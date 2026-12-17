import type { Metadata } from "next";
import { type LegalContent, LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
	title: "Privacy Policy · CleverPantry",
	description: "How CleverPantry handles your data.",
	alternates: { canonical: "/privacy" },
	openGraph: {
		title: "Privacy Policy · CleverPantry",
		description: "How CleverPantry handles your data.",
		url: "/privacy",
	},
	twitter: {
		title: "Privacy Policy · CleverPantry",
		description: "How CleverPantry handles your data.",
	},
};

const content: LegalContent = {
	en: {
		title: "Privacy Policy",
		updated: "Last updated: December 17, 2026",
		summary:
			"Short version: CleverPantry keeps your pantry and shopping lists on your own device. We have no accounts, no ads and no tracking, and we do not sell your data.",
		sections: [
			{
				title: "Who we are",
				paragraphs: [
					"CleverPantry is a pantry and shopping list app and website. For any privacy question or request, contact us at hello@cleverpantry.app.",
				],
			},
			{
				title: "Data we handle",
				paragraphs: [
					"Pantry items, shopping lists, purchase details and your preferences (theme and language) are stored in your browser's local storage, on your device. They are not sent to our servers.",
					"We do not ask you to create an account and we do not collect your location. If you use the contact form on the website, the name, email address and message you type are sent to us only to answer you.",
				],
			},
			{
				title: "Analytics, ads and cookies",
				paragraphs: [
					"CleverPantry does not use advertising, analytics or tracking cookies. The only information saved by the website and the app is the local storage described above, needed for them to work.",
				],
			},
			{
				title: "Third parties",
				paragraphs: [
					"The website and the app are served as static files by a hosting provider, which may keep standard server logs (such as IP address and requested page) for security and operation. The contact form is delivered by Web3Forms (web3forms.com), which processes the name, email address and message you submit in order to forward them to us by email. We do not share your pantry data with anyone, because we do not receive it.",
				],
			},
			{
				title: "Retention and deletion",
				paragraphs: [
					"Your data stays on your device until you delete it. You can remove it at any time by deleting items in the app or by clearing the site data in your browser. Clearing it is permanent, as we have no copy.",
				],
			},
			{
				title: "Children",
				paragraphs: [
					"CleverPantry is not directed at children under 13 and we do not knowingly collect personal data from them.",
				],
			},
			{
				title: "Your rights",
				paragraphs: [
					"Since we do not hold your personal data, you already control it. If you believe we hold information about you, contact us and we will help you access, correct or delete it, as applicable under your local law (for example GDPR or LGPD).",
				],
			},
			{
				title: "Changes to this policy",
				paragraphs: [
					"If we change how we handle data, we will update this page and its date. If a change is significant, we will make it visible in the app.",
				],
			},
			{
				title: "Contact",
				paragraphs: ["Questions or requests: hello@cleverpantry.app."],
			},
		],
	},
	pt: {
		title: "Política de Privacidade",
		updated: "Última atualização: 17 de dezembro de 2026",
		summary:
			"Resumindo: o CleverPantry guarda a tua despensa e as listas de compras no teu próprio dispositivo. Não há contas, anúncios nem rastreamento, e não vendemos os teus dados.",
		sections: [
			{
				title: "Quem somos",
				paragraphs: [
					"O CleverPantry é uma app e um site de despensa e listas de compras. Para qualquer questão ou pedido sobre privacidade, contacta-nos em hello@cleverpantry.app.",
				],
			},
			{
				title: "Dados que tratamos",
				paragraphs: [
					"Os itens da despensa, as listas de compras, os detalhes de compra e as tuas preferências (tema e idioma) ficam guardados no armazenamento local do navegador, no teu dispositivo. Não são enviados para os nossos servidores.",
					"Não pedimos a criação de conta e não recolhemos a tua localização. Se usares o formulário de contacto do site, o nome, o e-mail e a mensagem que escreveres são enviados para nós apenas para te responder.",
				],
			},
			{
				title: "Análise, anúncios e cookies",
				paragraphs: [
					"O CleverPantry não usa publicidade, ferramentas de análise nem cookies de rastreamento. A única informação guardada pelo site e pela app é o armazenamento local descrito acima, necessário ao seu funcionamento.",
				],
			},
			{
				title: "Terceiros",
				paragraphs: [
					"O site e a app são servidos como ficheiros estáticos por um fornecedor de alojamento, que pode manter registos normais do servidor (como endereço IP e página pedida) por segurança e operação. O formulário de contacto é entregue pelo Web3Forms (web3forms.com), que processa o nome, o e-mail e a mensagem enviados para os reencaminhar para nós por e-mail. Não partilhamos os teus dados da despensa com ninguém, porque não os recebemos.",
				],
			},
			{
				title: "Conservação e eliminação",
				paragraphs: [
					"Os teus dados ficam no dispositivo até os apagares. Podes removê-los a qualquer momento eliminando itens na app ou limpando os dados do site no navegador. A limpeza é permanente, pois não temos cópia.",
				],
			},
			{
				title: "Crianças",
				paragraphs: [
					"O CleverPantry não se destina a menores de 13 anos e não recolhemos intencionalmente dados pessoais de crianças.",
				],
			},
			{
				title: "Os teus direitos",
				paragraphs: [
					"Como não guardamos os teus dados pessoais, já os controlas. Se achares que temos informação sobre ti, contacta-nos e ajudamos-te a aceder, corrigir ou eliminar, conforme a lei aplicável (por exemplo RGPD ou LGPD).",
				],
			},
			{
				title: "Alterações a esta política",
				paragraphs: [
					"Se mudarmos a forma como tratamos dados, atualizamos esta página e a respetiva data. Se a mudança for significativa, damos-lhe destaque na app.",
				],
			},
			{
				title: "Contacto",
				paragraphs: ["Questões ou pedidos: hello@cleverpantry.app."],
			},
		],
	},
};

export default function PrivacyPage() {
	return <LegalPage content={content} />;
}
