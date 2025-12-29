import { motion } from 'motion/react';

function PositionAndDuration() {
	return (
		<div id="PositionAndDuration">
			<motion.h1 initial={{ opacity: 0, x: -500 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'linear' }}>
				Hello world!
			</motion.h1>
		</div>
	);
}

export default PositionAndDuration;
