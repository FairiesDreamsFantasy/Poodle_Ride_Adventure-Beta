import { playClassicHenCluck } from '../Chicken/Hen';

export function playClassicCamreonCluck(ctx: AudioContext, sfxConnector: (node: AudioNode, hasReverb: boolean) => void, hasReverb: boolean) {
  playClassicHenCluck(ctx, sfxConnector, hasReverb);
}
export * from './General';
