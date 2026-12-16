import React from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import SiteFooter from "../components/SiteFooter";

export default function PrivacyPolicy() {
  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <Link className="brand" to="/" aria-label="Ir para o início">
          <span className="brand-mark">
            <img src="/favicon.png" alt="" />
          </span>
          <span>
            Click <i>Fila</i>
          </span>
        </Link>
        <Link className="privacy-back" to="/">
          <ArrowLeft size={16} /> Voltar ao sistema
        </Link>
      </header>

      <main className="privacy-main">
        <article className="privacy-card">
          <div className="privacy-title">
            <span>
              <ShieldCheck size={26} />
            </span>
            <div>
              <small>Privacidade e proteção de dados</small>
              <h1>Política de Privacidade</h1>
              <p>Última atualização: 16 de dezembro de 2026.</p>
            </div>
          </div>

          <p>
            O Click Fila respeita a sua privacidade e trata dados pessoais com
            transparência, segurança e de acordo com a Lei Geral de Proteção de
            Dados Pessoais — LGPD (Lei nº 13.709/2018). Esta Política explica
            como os dados são utilizados durante o acesso e o uso do sistema.
          </p>

          <section>
            <h2>1. A quem esta Política se aplica</h2>
            <p>
              Esta Política se aplica aos clientes, profissionais, estabelecimentos
              e demais pessoas que acessam o Click Fila, criam uma conta,
              participam de filas ou utilizam as funcionalidades disponíveis.
            </p>
          </section>

          <section>
            <h2>2. Quais dados podemos tratar</h2>
            <ul>
              <li>
                <strong>Dados de cadastro:</strong> nome completo, e-mail
                utilizado como login, senha armazenada de forma criptografada e
                telefone.
              </li>
              <li>
                <strong>Dados profissionais:</strong> nome da empresa ou
                estabelecimento.
              </li>
              <li>
                <strong>Dados de autenticação:</strong> token de acesso, perfil
                da conta e identificador da conta Google, quando o usuário
                escolher o login social.
              </li>
              <li>
                <strong>Dados de uso:</strong> histórico de entrada em filas,
                serviço escolhido, posição, horários, chamadas perdidas, status
                de espera e registros relacionados ao atendimento.
              </li>
              <li>
                <strong>Dados de rastreio e auditoria:</strong> endereço IP e
                informações do navegador ou dispositivo (user agent),
                registrados no momento do aceite dos termos para comprovar o
                consentimento e proteger o sistema.
              </li>
              <li>
                <strong>Preferências locais:</strong> identificadores de sessão
                da fila e preferências de notificação armazenados no navegador.
              </li>
              <li>
                <strong>Dados financeiros e de auditoria:</strong> Histórico de
                pagamentos, mudanças de status da assinatura (ativações,
                suspensões, cancelamentos), links de faturas e CPF/CNPJ do
                estabelecimento contratante. Estes dados são tratados para controle de
                inadimplência e auditoria fiscal.
              </li>
              <li>
                <strong>Dados de atendimentos presenciais e convites de equipe:</strong>{" "}
                Nome de clientes sem conta cadastrados manualmente pelo
                estabelecimento para controle de fila presencial (walk-in) e
                endereço de e-mail de profissionais convidados a integrar uma equipe.
              </li>
            </ul>
            <p>
              A senha é utilizada para autenticação e é armazenada de forma
              criptografada (hash). O Click Fila não solicita CPF,
              data de nascimento, endereço ou localização por GPS para o
              funcionamento normal da conta de clientes nas filas. Contudo, para
              estabelecimentos que contratam planos pagos, dados de faturamento
              (como CPF/CNPJ e endereço) serão exigidos estritamente para a
              emissão de cobranças e notas.
            </p>
          </section>

          <section>
            <h2>2.1. Dados de Pagamento e Faturamento</h2>
            <p>
              Quando o estabelecimento contrata um plano pago, as informações
              financeiras são enviadas diretamente ao nosso parceiro de
              pagamentos (Asaas).
            </p>
            <ul>
              <li>
                <strong>Cartão de Crédito:</strong> O Click Fila não captura nem
                armazena o número completo do cartão de crédito ou o código de
                segurança (CVV) em seus servidores. Retemos estritamente um
                token criptografado (identificador seguro fornecido pelo
                gateway), a bandeira e os 4 (quatro) últimos dígitos do cartão.
                Esses dados são usados com a finalidade exclusiva de exibição
                visual no painel e para viabilizar as renovações.
              </li>
              <li>
                <strong>Dados do Titular e Endereço de Cobrança:</strong> O nome
                impresso no cartão, CPF/CNPJ do titular, CEP e demais dados de
                endereço solicitados no cadastro do método
                de pagamento não são salvos na base de dados do Click Fila.
                Essas informações são repassadas no momento da digitação, via
                integração segura (API), diretamente ao gateway de pagamento
                (Asaas) para validação antifraude e processamento da cobrança.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. Para que usamos os dados</h2>
            <ul>
              <li>Criar, identificar, autenticar e proteger a conta.</li>
              <li>Permitir a recuperação de acesso e a alteração de senha.</li>
              <li>
                Criar e administrar filas e acompanhar atendimentos em tempo
                real.
              </li>
              <li>
                Gerenciar uma posição ativa por usuário e prevenir ocupações
                duplicadas ou fraudulentas.
              </li>
              <li>
                Exibir aos clientes informações necessárias sobre o
                estabelecimento e a fila.
              </li>
              <li>
                Enviar notificações relacionadas à posição e ao andamento do
                atendimento, quando autorizadas.
              </li>
              <li>
                Prestar suporte, prevenir fraudes, investigar falhas e manter a
                segurança do sistema.
              </li>
              <li>
                Registrar e demonstrar o aceite dos termos e da Política de
                Privacidade.
              </li>
              <li>
                Cumprir obrigações legais e exercer direitos em processos
                judiciais, administrativos ou arbitrais.
              </li>
              <li>
                Aprimorar o desempenho e as funcionalidades com dados agregados
                ou anonimizados, quando possível.
              </li>
            </ul>
          </section>

          <section>
            <h2>4. Bases legais</h2>
            <p>
              Conforme a finalidade, o tratamento poderá se basear no
              consentimento, na execução do serviço solicitado ou de
              procedimentos relacionados a ele, no cumprimento de obrigação
              legal ou regulatória, no legítimo interesse e no exercício regular
              de direitos, nos termos da LGPD.
            </p>
          </section>

          <section>
            <h2>5. Compartilhamento de dados</h2>
            <p>
              Os dados poderão ser tratados por provedores de infraestrutura,
              hospedagem, autenticação, comunicação e suporte estritamente para
              viabilizar o Click Fila. Informações necessárias ao atendimento
              também poderão ser compartilhadas entre o cliente e o profissional
              responsável pela fila em que o cliente ingressar.
            </p>
            <p>
              Os dados cadastrais e de faturamento dos proprietários de
              estabelecimentos que contratam planos pagos (como Nome, CPF/CNPJ,
              E-mail, Telefone, Endereço e IP) são compartilhados com o parceiro
              processador de pagamentos (Asaas) exclusivamente para fins de
              criação de conta de cobrança, prevenção a fraudes e processamento
              de transações.
            </p>
            <aside className="privacy-highlight">
              <h3>Comunicações Transacionais de Faturamento:</h3>
              <p>
                O endereço de e-mail e/ou telefone do titular da conta
                (estabelecimento) compartilhados com o gateway de pagamentos
                (Asaas) serão utilizados por este parceiro para o envio de
                comunicações sistêmicas e transacionais estritamente relacionadas
                à sua assinatura. Isso inclui o envio automático de avisos de
                emissão de novas cobranças, lembretes de vencimento, alertas de
                suspensão por inadimplência e recibos de confirmação de pagamento.
              </p>
            </aside>
            <p>
              Poderemos compartilhar informações quando exigido por lei, ordem
              judicial ou autoridade competente, ou para proteger direitos e a
              segurança dos usuários. Não comercializamos dados pessoais.
            </p>
          </section>

          <section>
            <h2>5.1. Infraestrutura e transferência internacional</h2>
            <p>
              Os dados são armazenados e processados por provedores terceiros de
              infraestrutura de nuvem de renome internacional. Esses provedores
              adotam práticas avançadas de segurança, incluindo controles de
              acesso, criptografia e firewalls, para reduzir o risco de acessos
              não autorizados.
            </p>
            <p>
              Seus dados podem ser armazenados e processados em servidores
              localizados fora do Brasil, como nos Estados Unidos.
              Essa transferência internacional ocorre somente para viabilizar o
              serviço e com fornecedores sujeitos a padrões rigorosos de
              segurança e proteção de dados, observadas as salvaguardas
              previstas na LGPD e nas normas da autoridade competente.
            </p>
          </section>

          <section>
            <h2>6. Armazenamento local e notificações</h2>
            <p>
              O sistema utiliza cookies estritamente necessários para autenticação
              e segurança da sessão, além do armazenamento local do navegador
              para manter o perfil da sessão,
              identificadores temporários da fila e preferências de notificação.
              Esses dados ajudam a manter o acesso e o acompanhamento do
              atendimento. Você pode apagar esses registros nas configurações do
              navegador, mas algumas funções podem deixar de funcionar até um
              novo acesso.
            </p>
            <p>
              Notificações do dispositivo somente são utilizadas após a
              permissão correspondente e podem ser desativadas nas configurações
              do navegador ou do aparelho.
            </p>
          </section>

          <section>
            <h2>7. Segurança da informação</h2>
            <p>
              Adotamos medidas técnicas e administrativas destinadas a impedir
              acessos não autorizados e situações acidentais ou ilícitas de
              destruição, perda, alteração ou divulgação. O tráfego entre o
              navegador e o sistema é protegido por HTTPS, criptografia e
              camadas de firewall. Nenhum sistema é totalmente imune a riscos;
              em caso de incidente que possa causar risco ou dano relevante,
              serão adotadas as comunicações exigidas pela legislação aplicável.
            </p>
          </section>

          <section>
            <h2>8. Retenção, exclusão e reativação da conta</h2>
            <p>
              Os dados são mantidos pelo período necessário para cumprir as
              finalidades desta Política, prestar o serviço e atender obrigações
              legais ou o exercício regular de direitos.
            </p>
            <p>
              Ao solicitar a exclusão no painel de configurações, a conta é
              desativada e permanece em processo de exclusão por 30 dias. Nesse
              período, você pode cancelar a exclusão: basta entrar novamente com
              as mesmas credenciais e confirmar a reativação. Depois do prazo,
              os dados serão eliminados ou anonimizados de forma definitiva,
              ressalvadas as hipóteses de conservação autorizadas ou exigidas
              pelo artigo 16 da LGPD.
            </p>
            <p>
              <strong>Atenção:</strong> Após o prazo de 30 dias, os dados
              cadastrais e credenciais do usuário (nome, e-mail, telefone,
              identificadores de login social, tokens de sessão e recuperação,
              inscrições de notificação, convites pendentes e cartões salvos
              vinculados ao estabelecimento) são eliminados ou substituídos por
              identificadores anônimos ("Usuário Excluído" / "Profissional Excluído").
              Registros de atendimentos em fila permanecem preservados de forma
              anonimizada para integridade operacional dos estabelecimentos, e
              os dados de faturamento, histórico de pagamentos, logs de assinatura
              e CPF/CNPJ vinculados ao estabelecimento são retidos pelos prazos
              exigidos pela legislação fiscal e tributária brasileira (em regra,
              5 anos), bem como para auditoria e prevenção a fraudes, conforme
              autorizado pelo art. 16 da LGPD.
            </p>
          </section>

          <section>
            <h2>9. Seus direitos</h2>
            <p>Nos termos da LGPD, você pode solicitar, quando aplicável:</p>
            <ul>
              <li>
                confirmação da existência de tratamento e acesso aos dados;
              </li>
              <li>
                correção de informações incompletas, inexatas ou desatualizadas;
              </li>
              <li>
                anonimização, bloqueio ou eliminação de dados desnecessários ou
                tratados em desconformidade;
              </li>
              <li>
                portabilidade, observadas as normas aplicáveis e os segredos
                comercial e industrial;
              </li>
              <li>informação sobre compartilhamentos realizados;</li>
              <li>
                revogação do consentimento e informação sobre suas
                consequências;
              </li>
              <li>
                revisão de decisões tomadas unicamente com base em tratamento
                automatizado, quando aplicável.
              </li>
            </ul>
            <p>
              Para proteger os dados, poderemos solicitar a confirmação da sua
              identidade antes de atender a um pedido. A atualização de dados,
              alteração de senha e exclusão da conta também estão disponíveis no
              painel de configurações.
            </p>
          </section>

          <section>
            <h2>10. Alterações e contato</h2>
            <p>
              Esta Política poderá ser atualizada para refletir mudanças no
              sistema, na legislação ou nas práticas de tratamento. A data da
              versão mais recente será sempre indicada no início da página.
            </p>
            <p>
              Dúvidas, solicitações de exercício de direitos ou comunicações
              relacionadas à privacidade e proteção de dados podem ser
              encaminhadas diretamente ao canal de atendimento do Click Fila
              pelo e-mail{" "}
              <a href="mailto:contato@clickfila.com.br">contato@clickfila.com.br</a>.
            </p>
          </section>

          <section>
            <h2>11. Planos, funcionalidades pagas e cobranças</h2>
            <p>
              O Click Fila poderá oferecer planos, recursos ou funcionalidades
              pagas. Quando houver cobrança, o preço, a periodicidade, as
              condições de pagamento e as regras de cancelamento serão
              apresentados de forma clara antes da contratação.
            </p>
            <p>
              Nenhuma cobrança será realizada sem a confirmação do usuário. Caso
              sejam utilizados serviços de pagamento de terceiros, os dados
              necessários à transação poderão ser tratados pelo provedor
              responsável, conforme os termos e a política de privacidade desse
              serviço e a legislação aplicável.
            </p>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
