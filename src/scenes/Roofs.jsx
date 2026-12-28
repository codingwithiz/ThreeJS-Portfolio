import Rain from './Rain.jsx';
import Scene, { Layer } from './Scene.jsx';
import { Far, Mid, Train } from './Street.jsx';

/* The skyline that closes every page, with the train going by. */
const Roofs = () => (
  <Scene view={[0, 90, 1600, 290]} air="out" className="roofs" aria-hidden="true">
    {(box) => (
      <>
        <div className="sky">
          <i />
          <i />
          <i />
        </div>
        <Layer box={box} depth={-4}>
          <Far />
        </Layer>
        <Layer box={box} depth={-8}>
          <Mid />
          <Train />
        </Layer>
        <Rain />
      </>
    )}
  </Scene>
);

export default Roofs;
