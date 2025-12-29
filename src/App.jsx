import './App.scss';
import PositionAndDuration from './components/PositionAndDuration';
import Interaction from './components/Interaction';
import Variants from './components/Variants';

function App() {
	return (
		<div id="App">
			<PositionAndDuration />
			<Interaction>Hello world!</Interaction>
			<Variants />
		</div>
	);
}

export default App;
