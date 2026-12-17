import type { Metadata } from "next";
import { type LegalContent, LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
	title: "Terms of Use · CleverPantry",
	description: "The terms that apply when you use CleverPantry.",
	alternates: { canonical: "/terms" },
	openGraph: {
		title: "Terms of Use · CleverPantry",
		description: "The terms that apply when you use CleverPantry.",
		url: "/terms",
	},
	twitter: {
		title: "Terms of Use · CleverPantry",
		description: "The terms that apply when you use CleverPantry.",
	},
};

const content: LegalContent = {
	en: {
		title: "Terms of Use",
		updated: "Last updated: December 17, 2026",
		summary:
			"Short version: use CleverPantry responsibly, keep in mind your data lives on your device, and treat expiry and recipe suggestions as helpful hints, not food safety advice.",
		sections: [
			{
				title: "Introduction and acceptance",
				paragraphs: [
					'These Terms of Use ("Terms") apply to your use of the CleverPantry website and app ("CleverPantry", "we", "us"). By using CleverPantry you agree to these Terms and to our Privacy Policy. If you do not agree, please do not use it.',
				],
			},
			{
				title: "Using the service",
				paragraphs: [
					"CleverPantry helps you track pantry items, plan shopping lists and reduce food waste. You may use it for personal, non-commercial purposes, provided you follow these Terms and the law.",
				],
			},
			{
				title: "Your content and data",
				paragraphs: [
					"Items and lists you create belong to you and are stored on your device. Because we keep no copy, you are responsible for your data: clearing your browser data or changing device may erase it permanently.",
				],
			},
			{
				title: "Acceptable use",
				paragraphs: [
					"You agree not to misuse CleverPantry: do not attempt to disrupt or overload the service, access it by unauthorized means, reverse engineer it except where the law allows, or use it for unlawful purposes.",
				],
			},
			{
				title: "Intellectual property",
				paragraphs: [
					"The CleverPantry name, design and software are protected by intellectual property laws. These Terms give you a limited, revocable, non-exclusive right to use the service, and no ownership of it.",
				],
			},
			{
				title: "Disclaimers",
				paragraphs: [
					'CleverPantry is provided "as is" and "as available", without warranties of any kind. Expiry dates, recipe ideas and other suggestions are informational only and are not food safety, nutrition or medical advice. Always check food condition and labels yourself.',
				],
			},
			{
				title: "Limitation of liability",
				paragraphs: [
					"To the maximum extent permitted by law, we are not liable for indirect or consequential losses, loss of data, or food waste, spoilage or illness arising from your use of CleverPantry. Nothing in these Terms excludes liability that cannot be excluded by law.",
				],
			},
			{
				title: "Changes and termination",
				paragraphs: [
					"We may change the service or these Terms at any time. When we do, we will update the date above; continuing to use CleverPantry means you accept the new Terms. We may suspend or end the service, and you may stop using it at any time.",
				],
			},
			{
				title: "Governing law",
				paragraphs: [
					"These Terms are governed by the laws applicable in our country of operation, without regard to conflict of law rules. Mandatory consumer rights in your country of residence are not affected.",
				],
			},
			{
				title: "Contact",
				paragraphs: ["Questions about these Terms: hello@cleverpantry.app."],
			},
		],
	},
	pt: {
		title: "Termos de Uso",
		updated: "Última atualização: 17 de dezembro de 2026",
		summary:
			"Resumindo: usa o CleverPantry com responsabilidade, lembra-te de que os teus dados ficam no teu dispositivo e trata as sugestões de validade e receitas como dicas úteis, não como aconselhamento de segurança alimentar.",
		sections: [
			{
				title: "Introdução e aceitação",
				paragraphs: [
					'Estes Termos de Uso ("Termos") aplicam-se à utilização do site e da app CleverPantry ("CleverPantry", "nós"). Ao usar o CleverPantry, aceitas estes Termos e a nossa Política de Privacidade. Se não concordares, não uses o serviço.',
				],
			},
			{
				title: "Utilização do serviço",
				paragraphs: [
					"O CleverPantry ajuda-te a controlar a despensa, planear listas de compras e reduzir o desperdício alimentar. Podes usá-lo para fins pessoais e não comerciais, desde que cumpras estes Termos e a lei.",
				],
			},
			{
				title: "O teu conteúdo e dados",
				paragraphs: [
					"Os itens e listas que crias são teus e ficam guardados no teu dispositivo. Como não mantemos cópia, és responsável pelos teus dados: limpar os dados do navegador ou mudar de dispositivo pode apagá-los de forma permanente.",
				],
			},
			{
				title: "Utilização aceitável",
				paragraphs: [
					"Comprometes-te a não fazer mau uso do CleverPantry: não tentes perturbar ou sobrecarregar o serviço, aceder por meios não autorizados, fazer engenharia reversa (salvo quando a lei o permita) nem usá-lo para fins ilícitos.",
				],
			},
			{
				title: "Propriedade intelectual",
				paragraphs: [
					"O nome, o design e o software do CleverPantry estão protegidos por leis de propriedade intelectual. Estes Termos concedem-te um direito limitado, revogável e não exclusivo de usar o serviço, sem qualquer propriedade sobre ele.",
				],
			},
			{
				title: "Isenção de garantias",
				paragraphs: [
					'O CleverPantry é fornecido "como está" e "conforme disponível", sem garantias de qualquer tipo. Datas de validade, ideias de receitas e outras sugestões são apenas informativas e não constituem aconselhamento de segurança alimentar, nutricional ou médico. Verifica sempre o estado e o rótulo dos alimentos.',
				],
			},
			{
				title: "Limitação de responsabilidade",
				paragraphs: [
					"Na máxima medida permitida por lei, não somos responsáveis por perdas indiretas ou consequenciais, perda de dados, nem por desperdício, deterioração de alimentos ou doença decorrentes do uso do CleverPantry. Nada nestes Termos exclui responsabilidade que a lei não permita excluir.",
				],
			},
			{
				title: "Alterações e cessação",
				paragraphs: [
					"Podemos alterar o serviço ou estes Termos a qualquer momento. Quando o fizermos, atualizamos a data acima; continuar a usar o CleverPantry significa aceitar os novos Termos. Podemos suspender ou encerrar o serviço, e podes deixar de o usar quando quiseres.",
				],
			},
			{
				title: "Lei aplicável",
				paragraphs: [
					"Estes Termos regem-se pela lei aplicável no país onde operamos, sem prejuízo das regras de conflito de leis. Os direitos imperativos do consumidor no teu país de residência não são afetados.",
				],
			},
			{
				title: "Contacto",
				paragraphs: ["Questões sobre estes Termos: hello@cleverpantry.app."],
			},
		],
	},
};

export default function TermsPage() {
	return <LegalPage content={content} />;
}
