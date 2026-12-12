// Registers the video chosen by the VIDEO env var (render.command asks). Story = src/videos/<VIDEO>/.
// Format: 9:16 (default) or 16:9 when REMOTION_ASPECT=16:9 (see references/09_WIDE_16x9.md).
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
import {WIDE} from './engine/camera/camera';
const [W, H] = WIDE ? [1920, 1080] : [1080, 1920];
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={W} height={H} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={W / 2} height={H / 2} />
</>);
