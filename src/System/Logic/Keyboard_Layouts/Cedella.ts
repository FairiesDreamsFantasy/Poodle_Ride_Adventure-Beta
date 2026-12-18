import { KeyboardLayout } from './LayoutTypes';
import { MovementMode } from '../Core/Types';
import { handleInteraction } from '../Engine/Interaction';
import { handleRegularMultiTap, handleShiftMultiTap } from '../../Imports/M/MultiTap';
import { getMenuOpenAnnouncement, getMenuCloseAnnouncement } from '../../UI/PoodleSelection/PoodleSelectionHelper';

export const CedellaLayout: KeyboardLayout = {
  name: 'Cedella',
  handleKeyDown: (e, state, setGameState, audio, speak, announceToScreenReader, gameStateRef, aTapCount, aTapTimeout, aShiftTapCount, aShiftTapTimeout, lastKeyTime) => {
    const isShift = e.shiftKey;

    // Key A: Location / Position Information (Multi-tap)
    if (e.code === 'KeyA') {
      if (isShift) {
        aShiftTapCount.current++;
        if (aShiftTapTimeout.current) clearTimeout(aShiftTapTimeout.current);
        aShiftTapTimeout.current = setTimeout(() => {
          handleShiftMultiTap(aShiftTapCount.current, gameStateRef.current, speak, announceToScreenReader);
          aShiftTapCount.current = 0;
        }, 400);
      } else {
        aTapCount.current++;
        if (aTapTimeout.current) clearTimeout(aTapTimeout.current);
        aTapTimeout.current = setTimeout(() => {
          handleRegularMultiTap(aTapCount.current, gameStateRef.current, speak, announceToScreenReader);
          aTapCount.current = 0;
        }, 400);
      }
      return false; // Allow key to pass through for movement (turning left)
    }

    // W Key: Toggle Movement Mode (Gallop, Canter, Trot, Walk, Slow Walk, Very Slow Walk depending on animal)
    if (e.code === 'KeyW' && !isShift) {
      const animal = state.ridingAnimal;
      let modes: MovementMode[] = ['Gallop', 'Canter', 'Trot', 'Walk', 'Slow Walk', 'Very Slow Walk'];
      // Geese, Opossums, Rabbits and Chickens do not use Canter and Gallop gates scientifically
      const limitedAnimals = [
        'White Goose', 'goose',
        'Female Opossum', 'opossum',
        'White Rabbit', 'rabbit',
        'Camreon', 'chicken'
      ];

      if (limitedAnimals.includes(animal)) {
        modes = ['Trot', 'Walk', 'Slow Walk', 'Very Slow Walk'];
      }
      
      const currentIndex = modes.indexOf(state.movementMode);
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % modes.length;
      const nextMode = modes[nextIndex];
      
      setGameState(prev => ({ ...prev, movementMode: nextMode }));
      const msg = `Movement mode toggled to ${nextMode}.`;
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      return true;
    }

    // R Key: Announce Riding Animal
    if (e.code === 'KeyR' && !isShift) {
      const msg = `You are currently riding ${state.ridingAnimal}.`;
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      return true;
    }

    // Digit 6: Toggle Strafing
    if (e.code === 'Digit6' && !isShift) {
      const next = !state.isStrafingEnabled;
      setGameState(prev => ({ ...prev, isStrafingEnabled: next }));
      const msg = next ? "Strafing enabled." : "Strafing disabled.";
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      return true;
    }

    // [ and ]: Cruise Control (Target Speed)
    if (e.code === 'BracketLeft' && !isShift) {
      const nextSpeed = Math.max(0, state.targetSpeed - 5);
      setGameState(prev => ({ ...prev, targetSpeed: nextSpeed }));
      const msg = `Target speed decreased to ${nextSpeed}.`;
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      return true;
    }
    if (e.code === 'BracketRight' && !isShift) {
      const nextSpeed = Math.min(100, state.targetSpeed + 5);
      setGameState(prev => ({ ...prev, targetSpeed: nextSpeed }));
      const msg = `Target speed increased to ${nextSpeed}.`;
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      return true;
    }

    // J Key: Access Inventory
    if (e.code === 'KeyJ' && !isShift) {
      const next = !state.isInventoryOpen;
      setGameState(prev => ({ 
        ...prev, 
        isInventoryOpen: next,
        inventoryTab: 'Items',
        inventoryMenuMode: 'Selection',
        selectedInventoryIndex: 0,
        isWalletOpen: false,
        inventoryFocus: 'Tabs'
      }));
      const msg = next ? "Inventory opened." : "Inventory closed.";
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      return true;
    }

    // Slash Key: Access Poodle Selection Menu
    if (e.code === 'Slash' && !isShift) {
      const next = !state.isPoodleSelectionOpen;
      setGameState(prev => ({ 
        ...prev, 
        isPoodleSelectionOpen: next,
        selectedPoodleIndex: 0,
        poodleMenuMode: 'Selection',
        selectedPoodleActionIndex: 0
      }));
      const msg = next ? getMenuOpenAnnouncement(state.area) : getMenuCloseAnnouncement(state.area);
      speak(msg, 'EN_US');
      announceToScreenReader(msg);
      return true;
    }
    if (e.code === 'KeyO' && !isShift) {
      if (state.isInventoryOpen) {
        if (state.inventoryTab === 'Heart' || state.inventoryTab === 'Map') {
          speak(`Viewing ${state.inventoryTab} status.`, 'EN_US');
          return true;
        }

        if (state.isWalletOpen) {
          const walletItems = ['ID Card', 'Credit Card', 'Library Card', 'Photo of Abigay'];
          const item = walletItems[state.selectedWalletIndex];
          speak(`Description of ${item}: A very important item kept safely in your wallet.`, 'EN_US');
          return true;
        }

        if (state.inventoryMenuMode === 'Selection') {
          const item = state.inventory.items[state.selectedInventoryIndex];
          if (item?.id === 'wallet') {
            setGameState(prev => ({ ...prev, isWalletOpen: true, selectedWalletIndex: 0 }));
            speak("Wallet opened. View items in wallet. Use arrows to navigate.", 'EN_US');
            return true;
          }
          setGameState(prev => ({ ...prev, inventoryMenuMode: 'Action', selectedActionIndex: 0 }));
          const actionMsg = item?.id === 'umbrella' ? "Action menu opened. Open, Close, Check, Combine, or Equip." : "Action menu opened. Use, Check, Combine, or Equip.";
          speak(actionMsg, 'EN_US');
        } else {
          // Handle Action
          const item = state.inventory.items[state.selectedInventoryIndex];
          if (item) {
            let actions = ['Use', 'Check', 'Combine', 'Equip'];
            if (item.id === 'umbrella') actions = ['Open', 'Close', 'Check', 'Combine', 'Equip'];
            
            const action = actions[state.selectedActionIndex];
            speak(`${action}ing ${item.name}`, 'EN_US');
            // Logic for actions
            if (item.id === 'umbrella' && (action === 'Open' || action === 'Close')) {
              speak(`Umbrella ${action === 'Open' ? 'opened' : 'closed'}.`, 'EN_US');
              setGameState(prev => ({ ...prev, inventoryMenuMode: 'Selection' }));
            }
          }
        }
        return true;
      } else {
        // World Interaction Logic
        setGameState(prev => handleInteraction(prev, speak, audio));
      }
      return true;
    }

    // X Key: Exit Menu / Back
    if (e.code === 'KeyX' && !isShift) {
      if (state.isInventoryOpen) {
        if (state.inventoryFocus === 'Content') {
          if (state.isWalletOpen) {
            setGameState(prev => ({ ...prev, isWalletOpen: false }));
            speak("Back to items list.", 'EN_US');
          } else if (state.inventoryMenuMode === 'Action') {
            setGameState(prev => ({ ...prev, inventoryMenuMode: 'Selection' }));
            speak("Back to item selection.", 'EN_US');
          } else {
            setGameState(prev => ({ ...prev, inventoryFocus: 'Tabs' }));
            speak("Back to tabs navigation.", 'EN_US');
          }
        } else {
          setGameState(prev => ({ ...prev, isInventoryOpen: false }));
          speak("Inventory closed.", 'EN_US');
        }
        return true;
      }
    }

    // Enter Key Support
    if (e.code === 'Enter' && !isShift && state.isInventoryOpen) {
      if (state.inventoryFocus === 'Tabs') {
        if (state.inventoryTab === 'Exit') {
          setGameState(prev => ({ ...prev, isInventoryOpen: false }));
          speak("Inventory closed.", 'EN_US');
        } else {
          setGameState(prev => ({ ...prev, inventoryFocus: 'Content' }));
          speak(`${state.inventoryTab} content focused.`, 'EN_US');
        }
      } else {
        // Selection activation
        if (state.inventoryTab === 'Items') {
          const item = state.inventory.items[state.selectedInventoryIndex];
          if (state.isWalletOpen) {
            const walletItems = ['ID Card', 'Credit Card', 'Library Card', 'Photo of Abigay'];
            speak(`Viewing ${walletItems[state.selectedWalletIndex]}`, 'EN_US');
          } else if (state.inventoryMenuMode === 'Selection') {
            if (item?.id === 'wallet') {
              setGameState(prev => ({ ...prev, isWalletOpen: true, selectedWalletIndex: 0 }));
              speak("Wallet opened.", 'EN_US');
            } else {
              setGameState(prev => ({ ...prev, inventoryMenuMode: 'Action', selectedActionIndex: 0 }));
              speak("Opening action menu.", 'EN_US');
            }
          } else {
             let actions = ['Use', 'Check', 'Combine', 'Equip'];
             if (item?.id === 'umbrella') actions = ['Open', 'Close', 'Check', 'Combine', 'Equip'];
             speak(`${actions[state.selectedActionIndex]}ing ${item?.name}`, 'EN_US');
          }
        } else if (state.inventoryTab === 'Heart') {
           const heartDetails = ["Kindness Level", "Heart Count", "Recent Deeds"];
           speak(`Selecting ${heartDetails[state.selectedHeartDetailIndex]}`, 'EN_US');
        } else if (state.inventoryTab === 'Map') {
           const mapDetails = ["Current Building", "Nearby Landmarks", "Area Description"];
           speak(`Selecting ${mapDetails[state.selectedMapDetailIndex]}`, 'EN_US');
        }
      }
      return true;
    }

    // Arrow Keys for Inventory Navigation
    if (state.isInventoryOpen) {
      // System Status shortcut while in inventory (Allow it to pass through)
      if (isShift && e.code === 'KeyM') return false;

      const tabs: ('Items' | 'Heart' | 'Map' | 'Exit')[] = ['Items', 'Heart', 'Map', 'Exit'];
      
      // Tab Navigation (Only when focus is on Tabs)
      if (state.inventoryFocus === 'Tabs') {
        if (e.code === 'ArrowRight') {
          const currentIndex = tabs.indexOf(state.inventoryTab);
          const nextIndex = (currentIndex + 1) % tabs.length;
          setGameState(prev => ({ ...prev, inventoryTab: tabs[nextIndex] }));
          speak(`Tab: ${tabs[nextIndex]}`, 'EN_US');
          return true;
        }
        if (e.code === 'ArrowLeft') {
          const currentIndex = tabs.indexOf(state.inventoryTab);
          const nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          setGameState(prev => ({ ...prev, inventoryTab: tabs[nextIndex] }));
          speak(`Tab: ${tabs[nextIndex]}`, 'EN_US');
          return true;
        }
        if (e.code === 'ArrowDown') {
          if (state.inventoryTab === 'Exit') return true;
          setGameState(prev => ({ ...prev, inventoryFocus: 'Content' }));
          speak("Focus moved to content area.", 'EN_US');
          return true;
        }
        return true; // Swallow
      }

      // Content Navigation
      if (state.inventoryFocus === 'Content') {
        if (e.code === 'ArrowUp') {
          if (state.inventoryTab === 'Items') {
            if (state.isWalletOpen) {
              const nextIndex = (state.selectedWalletIndex - 1 + 4) % 4;
              setGameState(prev => ({ ...prev, selectedWalletIndex: nextIndex }));
              const walletItems = ['ID Card', 'Credit Card', 'Library Card', 'Photo of Abigay'];
              speak(walletItems[nextIndex], 'EN_US');
            } else if (state.inventoryMenuMode === 'Selection') {
              const nextIndex = Math.max(0, state.selectedInventoryIndex - 1);
              setGameState(prev => ({ ...prev, selectedInventoryIndex: nextIndex }));
              speak(state.inventory.items[nextIndex]?.name || "Empty", 'EN_US');
            } else {
              const item = state.inventory.items[state.selectedInventoryIndex];
              const actionCount = item?.id === 'umbrella' ? 5 : 4;
              const nextIndex = (state.selectedActionIndex - 1 + actionCount) % actionCount;
              setGameState(prev => ({ ...prev, selectedActionIndex: nextIndex }));
              let actions = ['Use', 'Check', 'Combine', 'Equip'];
              if (item?.id === 'umbrella') actions = ['Open', 'Close', 'Check', 'Combine', 'Equip'];
              speak(actions[nextIndex], 'EN_US');
            }
          } else if (state.inventoryTab === 'Heart') {
            const nextIndex = (state.selectedHeartDetailIndex - 1 + 3) % 3; // 3 details
            setGameState(prev => ({ ...prev, selectedHeartDetailIndex: nextIndex }));
            const details = ["Kindness Level", "Heart Count", "Recent Deeds"];
            speak(details[nextIndex], 'EN_US');
          } else if (state.inventoryTab === 'Map') {
            const nextIndex = (state.selectedMapDetailIndex - 1 + 3) % 3; // 3 details
            setGameState(prev => ({ ...prev, selectedMapDetailIndex: nextIndex }));
            const details = ["Current Building", "Nearby Landmarks", "Area Description"];
            speak(details[nextIndex], 'EN_US');
          }
          return true;
        }

        if (e.code === 'ArrowDown') {
          if (state.inventoryTab === 'Items') {
            if (state.isWalletOpen) {
              const nextIndex = (state.selectedWalletIndex + 1) % 4;
              setGameState(prev => ({ ...prev, selectedWalletIndex: nextIndex }));
              const walletItems = ['ID Card', 'Credit Card', 'Library Card', 'Photo of Abigay'];
              speak(walletItems[nextIndex], 'EN_US');
            } else if (state.inventoryMenuMode === 'Selection') {
              const nextIndex = (state.selectedInventoryIndex + 1) % Math.max(1, state.inventory.items.length);
              setGameState(prev => ({ ...prev, selectedInventoryIndex: nextIndex }));
              speak(state.inventory.items[nextIndex]?.name || "Empty", 'EN_US');
            } else {
              const item = state.inventory.items[state.selectedInventoryIndex];
              const actionCount = item?.id === 'umbrella' ? 5 : 4;
              const nextIndex = (state.selectedActionIndex + 1) % actionCount;
              setGameState(prev => ({ ...prev, selectedActionIndex: nextIndex }));
              let actions = ['Use', 'Check', 'Combine', 'Equip'];
              if (item?.id === 'umbrella') actions = ['Open', 'Close', 'Check', 'Combine', 'Equip'];
              speak(actions[nextIndex], 'EN_US');
            }
          } else if (state.inventoryTab === 'Heart') {
            const nextIndex = (state.selectedHeartDetailIndex + 1) % 3;
            setGameState(prev => ({ ...prev, selectedHeartDetailIndex: nextIndex }));
            const details = ["Kindness Level", "Heart Count", "Recent Deeds"];
            speak(details[nextIndex], 'EN_US');
          } else if (state.inventoryTab === 'Map') {
            const nextIndex = (state.selectedMapDetailIndex + 1) % 3;
            setGameState(prev => ({ ...prev, selectedMapDetailIndex: nextIndex }));
            const details = ["Current Building", "Nearby Landmarks", "Area Description"];
            speak(details[nextIndex], 'EN_US');
          }
          return true;
        }

        if (e.code === 'ArrowRight' || e.code === 'ArrowLeft') {
          if (state.inventoryTab === 'Items' && state.inventoryMenuMode === 'Selection' && !state.isWalletOpen) {
            speak("Navigating within items area.", 'EN_US');
          } else if (state.inventoryTab === 'Heart') {
            speak("Cycling through heart meter items.", 'EN_US');
            const nextIndex = (state.selectedHeartDetailIndex + (e.code === 'ArrowRight' ? 1 : -1) + 3) % 3;
            setGameState(prev => ({ ...prev, selectedHeartDetailIndex: nextIndex }));
            const details = ["Kindness Level", "Heart Count", "Recent Deeds"];
            speak(details[nextIndex], 'EN_US');
          } else if (state.inventoryTab === 'Map') {
            speak("Cycling through map information.", 'EN_US');
            const nextIndex = (state.selectedMapDetailIndex + (e.code === 'ArrowRight' ? 1 : -1) + 3) % 3;
            setGameState(prev => ({ ...prev, selectedMapDetailIndex: nextIndex }));
            const details = ["Current Building", "Nearby Landmarks", "Area Description"];
            speak(details[nextIndex], 'EN_US');
          }
          return true;
        }
        return true; // Swallow arrow keys in content
      }
    }

    return false;
  }
};
