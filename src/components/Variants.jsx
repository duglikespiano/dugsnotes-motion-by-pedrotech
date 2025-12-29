import { motion } from 'motion/react';

const containerAnimation = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.25, delayChildren: 1 } },
};

const itemsAnimation = {
	hidden: { opacity: 0, x: 20 },
	visible: { opacity: 1, x: 0 },
};

function Variants() {
	const features = ['Fast', 'Declarative', 'Powerful', 'Fun'];

	return (
		<div id="Variants">
			<motion.ul variants={containerAnimation} initial="hidden" animate="visible">
				{features.map((feature) => (
					<motion.li key={feature} variants={itemsAnimation}>
						{feature}
					</motion.li>
				))}
			</motion.ul>
		</div>
	);
}

export default Variants;
