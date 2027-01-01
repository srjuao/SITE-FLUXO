import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Política de Privacidade | Fluxo Clínicas",
    description: "Política de privacidade do Fluxo Clínicas.",
    alternates: { canonical: "/politica-de-privacidade" },
    openGraph: {
        url: "/politica-de-privacidade",
        title: "Política de Privacidade | FluxoClínicas",
        description: "Política de privacidade do FluxoClínicas.",
        images: [{ url: "/assets/equipe-clinica.png", width: 1672, height: 941, alt: "Equipe de uma clínica usando o FluxoClínicas" }],
    },
};

export default function PoliticaDePrivacidade() {
    return (
        <main style={{ maxWidth: 860, margin: "0 auto", padding: "48px 24px", lineHeight: 1.7 }}>
            <a href="/" style={{ color: "inherit" }}>← Voltar para Fluxo Clínicas</a>
            <h1>Política de Privacidade</h1>
            <p><strong>Última atualização:</strong> 1º de janeiro de 2027</p>

            <p>
                A Fluxo Clínicas respeita a privacidade de seus usuários e se compromete a proteger os dados
                pessoais tratados por sua plataforma de gestão para clínicas e profissionais de saúde.
            </p>

            <h2>1. Dados que podemos coletar</h2>
            <p>
                Podemos tratar dados fornecidos no cadastro e no uso da plataforma, informações de contato,
                dados de agendamento, mensagens e informações técnicas necessárias para segurança, suporte e
                funcionamento do serviço. Dados de saúde são tratados apenas quando inseridos pelo cliente no
                contexto de sua utilização da plataforma e conforme suas instruções e responsabilidades legais.
            </p>

            <h2>2. Como usamos os dados</h2>
            <p>
                Os dados são usados para prestar, manter e aprimorar os serviços, organizar agendamentos,
                facilitar a comunicação solicitada pelo usuário, oferecer suporte, prevenir fraudes e cumprir
                obrigações legais. Não vendemos dados pessoais.
            </p>

            <h2>3. Dados de pacientes das clínicas</h2>
            <p>
                O FluxoClínicas é um sistema de gestão usado por clínicas e profissionais de saúde. A clínica
                decide quais dados de pacientes registra e para quê, e é a controladora desses dados. Nós os
                tratamos em nome dela, como operadores, apenas para prestar o serviço. Esses dados podem incluir
                nome, contato, agendamentos, documentos e informações de saúde.
            </p>

            <h2>4. Uso do WhatsApp</h2>
            <p>
                Quando a clínica conecta o número dela pela Plataforma do WhatsApp Business, da Meta, recebemos
                os identificadores da conta e do número, uma autorização de acesso e as mensagens trocadas com
                esse número. Usamos esses dados para mostrar, guardar e responder as conversas da clínica.
            </p>
            <p>
                A autorização de acesso é guardada de forma criptografada. Não vendemos as mensagens nem as
                usamos para publicidade. A Meta também trata as mensagens, conforme os termos dela. A clínica
                pode desconectar o número a qualquer momento, pela conta dela na Meta ou pedindo para nós.
            </p>

            <h2>5. Compartilhamento e fornecedores</h2>
            <p>
                Podemos compartilhar dados somente quando necessário para operar o serviço, por exemplo com
                provedores de hospedagem, segurança, comunicação e integração, sempre dentro da finalidade
                contratada e com medidas de proteção adequadas, ou quando exigido por lei.
            </p>

            <h2>6. Segurança e retenção</h2>
            <p>
                Adotamos medidas técnicas e administrativas razoáveis para proteger os dados contra acesso não
                autorizado, perda, alteração ou divulgação indevida. Mantemos os dados pelo período necessário
                às finalidades informadas, obrigações legais e defesa de direitos.
            </p>

            <h2>7. Direitos do titular</h2>
            <p>
                Nos termos da legislação aplicável, você pode solicitar confirmação de tratamento, acesso,
                correção, anonimização, eliminação quando cabível, portabilidade e informações sobre o uso dos
                seus dados. Para exercer seus direitos ou tirar dúvidas, escreva para
                <a href="mailto:joaovictorro11@gmail.com"> joaovictorro11@gmail.com</a>.
            </p>

            <h2>8. Exclusão de dados</h2>
            <p>
                O paciente deve pedir a exclusão dos dados à clínica que o atende. A clínica, ou qualquer pessoa
                que tenha falado conosco diretamente, pode pedir a exclusão pelo e-mail informado no fim desta
                página. Dados que a lei obriga a guardar, como o prontuário, são mantidos pelo prazo legal.
            </p>

            <h2>9. Cookies</h2>
            <p>
                Utilizamos cookies e tecnologias semelhantes quando necessários para funcionamento, segurança,
                preferências e análise de uso do site. Você pode controlar cookies nas configurações do seu
                navegador, embora isso possa afetar alguns recursos.
            </p>

            <h2>10. Alterações</h2>
            <p>
                Esta política pode ser atualizada para refletir mudanças no serviço ou na legislação. A versão
                vigente estará sempre disponível nesta página.
            </p>

            <h2>11. Contato</h2>
            <p>
                FluxoClínicas — CNPJ 58.878.631/0001-98<br />
                Site: <a href="https://fluxoclinicas.online">fluxoclinicas.online</a><br />
                Contato: <a href="mailto:joaovictorro11@gmail.com">joaovictorro11@gmail.com</a>
            </p>
        </main>
    );
}
