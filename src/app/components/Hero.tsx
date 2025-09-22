"use client";

import {
	Box,
	Heading,
	Container,
	Text,
	Button,
	Stack,
	Flex,
	Link,
} from "@chakra-ui/react";
import { FaWhatsapp } from "react-icons/fa";

export default function Hero() {
	return (
		<>
			<Container maxW={"3xl"}>
				<Stack
					as={Box}
					textAlign={"center"}
					spacing={{ base: 8, md: 14 }}
					py={{ base: 20, md: 36 }}>
					<Heading
						fontWeight={600}
						fontSize={{ base: "2xl", sm: "4xl", md: "6xl" }}
						lineHeight={"110%"}>
						Agendo Já e aumente a <br />
						<Text
							as={"span"}
							color={"green.400"}>
							produtividade do seu negócio!
						</Text>
					</Heading>
					<Text color={"gray.500"}>
						Agendar os seus horários nunca foi tão fácil. Com o Agendo Já, você
						já pode disponibilizar seus horários para seus clientes agendarem
						online, de forma prática e rápida.
					</Text>
					<Stack
						direction={"column"}
						spacing={3}
						align={"center"}>
						<Button
							as={Link}
							colorScheme={"green"}
							color={"white"}
							bg={"green.400"}
							rounded={"full"}
							px={6}
							_hover={{
								bg: "green.500",
								textDecoration: "none",
							}}
							href={
								"https://api.whatsapp.com/send/?phone=5565996731038&text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais sobre%20o%20Agendo%20J%C3%A1&type=phone_number&app_absent=0"
							}
							isExternal={true}>
							<Flex
								gap={2}
								alignItems={"center"}>
								<FaWhatsapp />
								<Text>Quero saber mais</Text>
							</Flex>
						</Button>

						<Button
						variant={"link"}
							colorScheme={"blue"}
							size={"sm"}
							as={Link}
							href={"https://forms.gle/EJUmSy77hiZtQo328"}
							isExternal={true}>
							Entrar pra lista de espera
						</Button>
					</Stack>
				</Stack>
			</Container>
		</>
	);
}
