import { Box, Button, Text } from "@chakra-ui/react";
import {
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu"; // This comes from your generated UI components
import { LANGUAGE_VERSIONS } from "../constants";

const languages = Object.entries(LANGUAGE_VERSIONS);
const ACTIVE_COLOR = "blue.400";



const LanguageSelector = ({ language, onSelect }) => {
  return (
    <Box ml={2} mb={4}>
      <Text mb={2} fontSize="lg">
        Language:
      </Text>
      
      {/* MenuRoot replaces Menu */}
      <MenuRoot missioning={{ portalling: true }}>
        {/* MenuTrigger replaces MenuButton. 'asChild' is used to style the Button */}
        <MenuTrigger asChild>
          <Button variant="outline" size="sm" colorPalette="gray">
            {language}
          </Button>
        </MenuTrigger>

        {/* MenuContent replaces MenuList */}
        <MenuContent bg="#110c1b" minW="150px">
          {languages.map(([lang, version]) => (
            <MenuItem
              key={lang}
              value={lang} // REQUIRED in v3
              color={lang === language ? ACTIVE_COLOR : "white"}
              bg={lang === language ? "gray.900" : "transparent"}
              _hover={{
                color: ACTIVE_COLOR,
                bg: "gray.800",
              }}
              onClick={() => onSelect(lang)}
            >
              <Box display="flex" justifyContent="space-between" width="100%">
                <Text>{lang}</Text>
                <Text as="span" color="gray.600" fontSize="xs">
                  ({version})
                </Text>
              </Box>
            </MenuItem>
          ))}
        </MenuContent>
      </MenuRoot>
    </Box>
  );
};

export default LanguageSelector;