import { motion } from 'motion/react';

function Interaction({ children, stiffness = 20, duration = 0.5, damping = 5 }) {
	return (
		<div id="Interaction">
			<motion.button
				whileHover={{ scale: 1.15, y: -2 }}
				whileTap={{ scale: 0.9, y: 1 }}
				transition={{ type: 'spring', stiffness, duration, damping }}
			>
				{children}
			</motion.button>
		</div>
	);
}

export default Interaction;
