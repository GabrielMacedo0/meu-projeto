/**
 * A/B Testing Utility
 * Sistema simples de testes A/B para CTAs e outras variações
 */

export type ABTest = 'control' | 'variant_a' | 'variant_b';

interface ABTestConfig {
  testName: string;
  variants: {
    control: number; // peso em % (ex: 50 para 50%)
    variant_a: number;
    variant_b: number;
  };
}

/**
 * Determina qual variante mostrar para o usuário
 * Usa localStorage para manter consistência entre sessões
 */
export function getABTestVariant(testName: string, config: ABTestConfig): ABTest {
  // Verificar se usuário já tem uma variante atribuída
  const storageKey = `ab_test_${testName}`;
  const existingVariant = localStorage.getItem(storageKey) as ABTest | null;
  
  if (existingVariant) {
    return existingVariant;
  }

  // Atribuir nova variante baseado nos pesos
  const random = Math.random() * 100;
  let variant: ABTest;

  if (random < config.variants.control) {
    variant = 'control';
  } else if (random < config.variants.control + config.variants.variant_a) {
    variant = 'variant_a';
  } else {
    variant = 'variant_b';
  }

  // Salvar variante para próximas visitas
  localStorage.setItem(storageKey, variant);
  
  // Track qual variante foi atribuída
  console.log(`A/B Test ${testName}: ${variant}`);
  
  return variant;
}

/**
 * Limpa testes A/B (útil para desenvolvimento)
 */
export function clearABTests() {
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('ab_test_')) {
      localStorage.removeItem(key);
    }
  });
}

/**
 * Exemplo de configuração de teste para CTAs de E-book
 */
export const ebookCTATest: ABTestConfig = {
  testName: 'ebook_cta',
  variants: {
    control: 33, // "Baixar E-book Grátis"
    variant_a: 33, // "Baixar E-book Grátis 🎁"
    variant_b: 34, // "Receber E-book Agora"
  },
};

/**
 * Textos de CTA baseado na variante
 */
export function getEbookCTAText(variant: ABTest): string {
  const texts = {
    control: 'Baixar E-book Grátis',
    variant_a: 'Baixar E-book Grátis 🎁',
    variant_b: 'Receber E-book Agora',
  };
  
  return texts[variant];
}

/**
 * Exemplo de configuração para cores de botão
 */
export const buttonColorTest: ABTestConfig = {
  testName: 'button_color',
  variants: {
    control: 50, // Azul/Roxo gradient
    variant_a: 25, // Verde
    variant_b: 25, // Laranja
  },
};

/**
 * Classes CSS baseado na variante de cor
 */
export function getButtonColorClass(variant: ABTest): string {
  const classes = {
    control: 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700',
    variant_a: 'bg-green-600 hover:bg-green-700',
    variant_b: 'bg-orange-600 hover:bg-orange-700',
  };
  
  return classes[variant];
}
