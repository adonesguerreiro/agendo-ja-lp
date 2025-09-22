import {
	Accordion,
	AccordionItem,
	AccordionButton,
	AccordionPanel,
	AccordionIcon,
	Box,
	Heading,
	GridItem,
} from "@chakra-ui/react";

export default function FAQ() {
	return (
		<>
			<GridItem
				w="100%"
				p={5}
				textAlign="center"
				colSpan={{ base: 1, sm: 2, md: 2 }}>
				<Heading as={"h6"}> FAQ{""}</Heading>
			</GridItem>
			<Accordion allowMultiple>
				<AccordionItem>
					<h2>
						<AccordionButton>
							<Box
								as="span"
								flex="1"
								textAlign="left">
								Quanto custa o Agendo Já?
							</Box>
							<AccordionIcon />
						</AccordionButton>
					</h2>
					<AccordionPanel pb={4}>
						Estamos em fase inicial de desenvolvimento, mas estamos trabalhando
						para oferecer a melhor experiência possível.
					</AccordionPanel>
				</AccordionItem>

				<AccordionItem>
					<h2>
						<AccordionButton>
							<Box
								as="span"
								flex="1"
								textAlign="left">
								Preciso instalar algum software?
							</Box>
							<AccordionIcon />
						</AccordionButton>
					</h2>
					<AccordionPanel pb={4}>
						Não, o Agendo Já é uma plataforma totalmente online. Você pode
						acessá-lo de qualquer dispositivo com conexão à internet.
					</AccordionPanel>
				</AccordionItem>
				<AccordionItem>
					<h2>
						<AccordionButton>
							<Box
								as="span"
								flex="1"
								textAlign="left">
								Meus dados estão seguros?
							</Box>
							<AccordionIcon />
						</AccordionButton>
					</h2>
					<AccordionPanel pb={4}>
						Sim, o Agendo Já utiliza medidas de segurança para proteger suas
						informações.
					</AccordionPanel>
				</AccordionItem>
				<AccordionItem>
					<h2>
						<AccordionButton>
							<Box
								as="span"
								flex="1"
								textAlign="left">
								Posso personalizar meus horários e serviços?
							</Box>
							<AccordionIcon />
						</AccordionButton>
					</h2>
					<AccordionPanel pb={4}>
						Sim, você pode escolher horários que melhor se adequem à sua rotina.
					</AccordionPanel>
				</AccordionItem>
				<AccordionItem>
					<h2>
						<AccordionButton>
							<Box
								as="span"
								flex="1"
								textAlign="left">
								E se eu tiver algum problema ou dúvida?
							</Box>
							<AccordionIcon />
						</AccordionButton>
					</h2>
					<AccordionPanel pb={4}>
						Nossa equipe dará suporte por WhatsApp (escolha o canal que
						pretende usar) para te ajudar rapidamente.
					</AccordionPanel>
				</AccordionItem>
			</Accordion>
		</>
	);
}
