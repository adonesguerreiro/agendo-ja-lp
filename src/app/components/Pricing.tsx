"use client";

import {
	Box,
	Stack,
	HStack,
	Heading,
	Text,
	VStack,
	useColorModeValue,
	List,
	ListItem,
	ListIcon,
	Button,
	Link,
} from "@chakra-ui/react";
import { FaCheckCircle, FaWhatsapp } from "react-icons/fa";

interface Props {
	children: React.ReactNode;
}

function PriceWrapper(props: Props) {
	const { children } = props;

	return (
		<Box
			mb={4}
			shadow="base"
			borderWidth="1px"
			alignSelf={{ base: "center", lg: "flex-start" }}
			borderColor={useColorModeValue("gray.200", "gray.500")}
			borderRadius={"xl"}>
			{children}
		</Box>
	);
}

export default function Pricing() {
	return (
		<Box py={12}>
			<VStack
				spacing={2}
				textAlign="center">
				<Heading
					as="h1"
					fontSize="4xl">
					Nosso plano
				</Heading>
				<Text
					fontSize="lg"
					color={"gray.500"}>
					Entre em contato para saber mais detalhes
				</Text>
			</VStack>
			<Stack
				direction={{ base: "column", md: "row" }}
				textAlign="center"
				justify="center"
				spacing={{ base: 4, lg: 10 }}
				py={10}>
				<PriceWrapper>
					<Box position="relative">
						<Box
							position="absolute"
							top="-16px"
							left="50%"
							style={{ transform: "translate(-50%)" }}></Box>
						<Box
							py={4}
							px={12}>
							<Text
								fontWeight="500"
								fontSize="2xl">
								Plano Mensal
							</Text>
							<HStack justifyContent="center">
								<Text
									fontSize="5xl"
									fontWeight="400">
									a consultar
								</Text>
							</HStack>
						</Box>
						<VStack
							bg={useColorModeValue("gray.50", "gray.700")}
							py={4}
							borderBottomRadius={"xl"}>
							<List
								spacing={3}
								textAlign="start"
								px={12}>
								<ListItem>
									<ListIcon
										as={FaCheckCircle}
										color="green.500"
									/>
									Dashboard
								</ListItem>
								<ListItem>
									<ListIcon
										as={FaCheckCircle}
										color="green.500"
									/>
									Agenda
								</ListItem>
								<ListItem>
									<ListIcon
										as={FaCheckCircle}
										color="green.500"
									/>
									Clientes
								</ListItem>
								<ListItem>
									<ListIcon
										as={FaCheckCircle}
										color="green.500"
									/>
									Serviços
								</ListItem>
								<ListItem>
									<ListIcon
										as={FaCheckCircle}
										color="green.500"
									/>
									Horários disponíveis
								</ListItem>
								<ListItem>
									<ListIcon
										as={FaCheckCircle}
										color="green.500"
									/>
									Horários indisponíveis
								</ListItem>
							</List>
							<Box
								w="80%"
								pt={7}
								gap={2}>
								<Button
									as={Link}
									w="full"
									href={
										"https://api.whatsapp.com/send/?phone=5565996731038&text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20Agendo%20J%C3%A1&type=phone_number&app_absent=0"
									}
									colorScheme="red"
									isExternal={true}
									gap={2}>
									<FaWhatsapp />
									Entre em contato
								</Button>
							</Box>
						</VStack>
					</Box>
				</PriceWrapper>
			</Stack>
		</Box>
	);
}
