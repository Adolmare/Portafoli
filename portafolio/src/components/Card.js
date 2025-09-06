import React from "react";
import { HStack, VStack, Image, Heading, Text } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Card = ({ title, description, imageSrc }) => {
  return (
    <VStack
      backgroundColor="white"
      borderRadius="lg"
      overflow="hidden"
      align="stretch"
      spacing={4}
    >
      {/* Imagen del proyecto */}
      <Image src={imageSrc} alt={title} objectFit="cover" />

      {/* Texto */}
      <VStack align="start" spacing={2} p={4}>
        <Heading as="h3" size="md" color="black">
          {title}
        </Heading>
        <Text color="gray.600">{description}</Text>

        {/* Link con flecha */}
        <HStack spacing={2} align="center">
          <Text color="blue.500" fontWeight="bold">
            See more
          </Text>
          <FontAwesomeIcon icon={faArrowRight} size="1x" />
        </HStack>
      </VStack>
    </VStack>
  );
};

export default Card;

