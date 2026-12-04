'use client';

import React from 'react';
import {
  Box,
  Container,
  Text,
  HStack,
  Flex,
  Badge,
  Image,
} from '@chakra-ui/react';
import Link from 'next/link';

export default function Footer() {
  return (
    <Box
      as="footer"
      bg="#07090e"
      borderTop="1px solid"
      borderColor="#232936"
      mt="auto"
      py={{ base: 8, md: 10 }}
    >
      <Container maxW="container.xl" px={{ base: 4, md: 8 }}>
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', md: 'center' }}
          gap={6}
        >
          <Box>
            <Flex align="center" gap={3}>
              <Image
                src="/logo.jpg"
                alt="Los Santos House"
                h="42px"
                w="auto"
                objectFit="contain"
                borderRadius="md"
              />
              <Box>
                <Text fontWeight="800" letterSpacing="wider" color="white">
                  LOS SANTOS HOUSE
                </Text>
                <Text fontSize="xs" color="gray.400" mt={0.5}>
                  Moda Streetwear • Barbearia Clássica & Moderna • Manicure Especializada
                </Text>
              </Box>
            </Flex>
          </Box>

          <HStack spacing={{ base: 4, sm: 6 }} fontSize="sm" color="gray.400" wrap="wrap">
            <Link href="/loja">
              <Text _hover={{ color: 'brand.400' }}>Loja</Text>
            </Link>
            <Link href="/barbearia">
              <Text _hover={{ color: 'brand.400' }}>Barbearia</Text>
            </Link>
            <Link href="/manicure">
              <Text _hover={{ color: 'brand.400' }}>Manicure</Text>
            </Link>
          </HStack>

          <HStack spacing={4}>
            <Badge colorScheme="green" variant="subtle" px={2.5} py={1} borderRadius="full" fontSize="xs">
              Atendimento via WhatsApp
            </Badge>
          </HStack>
        </Flex>

        <Box borderTop="1px solid" borderColor="#1e232f" mt={8} pt={6}>
          <Text fontSize="2xs" color="gray.500" textAlign="center">
            © {new Date().getFullYear()} Los Santos. Todos os direitos reservados. Pedidos e agendamentos confirmados via WhatsApp.
          </Text>
        </Box>
      </Container>
    </Box>
  );
}
