const pragas = [
    {
        id: 1,
        nome: "Lagarta-do-cartucho",
        cientifico: "Spodoptera frugiperda",
        cultura: "milho",
        sintomas: "Esta lagarta ataca principalmente a região central do milho, conhecida como cartucho. Ela raspa as folhas novas causando perfurações desalinhadas e deixa uma grande quantidade de excrementos parecidos com serragem úmida. Em ataques severos, destrói totalmente o ponto de crescimento da planta, reduzindo drasticamente a capacidade de produção da lavoura e provocando o sintoma de 'coração morto'.",
        controle: "O controle envolve o uso de plantas com tecnologia Bt e a liberação da microvespa Trichogramma pretiosum para destruir os ovos da praga. Também é recomendado o uso de inseticidas biológicos à base de Bacillus thuringiensis logo no início do aparecimento das primeiras folhas raspadas.",
        tags: ["furo", "raspado", "lagarta", "comer", "milho"],
imagem: "https://upload.wikimedia.org/wikipedia/commons/3/30/Spodoptera_frugiperda_larva.jpg"

    },

    {
        id: 2,
        nome: "Ferrugem Asiática",
        cientifico: "Phakopsora pachyrhizi",
        cultura: "soja",
        sintomas: "É uma das doenças mais severas da soja, caracterizada pelo aparecimento de minúsculos pontos escuros nas folhas inferiores. Esses pontos evoluem para lesões de coloração castanha onde se formam pequenas saliências chamadas pústulas, que liberam os esporos do fungo. A infecção causa o amarelecimento rápido e a queda precoce de quase todas as folhas, impedindo a formação e o enchimento correto dos grãos.",
        controle: "O manejo exige o respeito rigoroso ao período de vazio sanitário para eliminar plantas voluntárias que mantêm o fungo vivo. Também é fundamental a utilização de cultivares que apresentem genes de resistência e a aplicação preventiva de fungicidas específicos seguindo o monitoramento do clima.",
        tags: ["ponto", "amarelo", "folha", "fungo", "ferrugem", "soja"],
        imagem: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        nome: "Mosca-Minadora",
        cientifico: "Liriomyza spp.",
        cultura: "hortalicas",
        sintomas: "As larvas desta pequena mosca vivem e se alimentam no interior do tecido das folhas das hortaliças. Ao comerem o miolo da folha, elas cavam galerias ou canais sinuosos esbranquiçados que parecem linhas desenhadas ou pequenos mapas na superfície. Esse dano reduz severamente a área de fotossíntese da planta, deixando as folhas secas, quebradiças e com aspecto totalmente queimado.",
        controle: "Recomenda-se a preservação e liberação de vespinhas parasitoides naturais que atacam as larvas dentro das folhas. A instalação de armadilhas adesivas de cor amarela ajuda a capturar os adultos, e a destruição rápida dos restos da colheita anterior quebra o ciclo de reprodução do inseto.",
        tags: ["risco", "branco", "galeria", "folha", "caminho", "horta"],
        imagem: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        nome: "Cochonilha-Farinhenta",
        cientifico: "Pseudococcus spp.",
        cultura: "hortalicas",
        sintomas: "Estes pequenos insetos sugadores fixam-se nos caules, frutos e brotos, formando colônias cobertas por uma secreção branca e algodonosa. Eles sugam a seiva da planta, provocando murchamento, deformações e o enfraquecimento geral do vegetal. Além disso, eliminam um líquido pegajoso que atrai formigas e favorece o surgimento do fungo da fumagina, que escurece as folhas.",
        controle: "O controle é feito através da aplicação do fungo entomopatogênico Beauveria bassiana, que infecta e elimina o inseto. A introdução de predadores naturais como joaninhas da espécie Cryptolaemus e a realização de podas de limpeza nas partes mais afetadas ajudam a reduzir rapidamente a infestação.",
        tags: ["branco", "algodão", "grudado", "caule", "mancha"],
        imagem: "https://images.unsplash.com/photo-1599591452668-3f5f84719001?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        nome: "Pulgão Verde",
        cientifico: "Myzus persicae",
        cultura: "hortalicas",
        sintomas: "Vivem em grandes colônias localizadas principalmente na face inferior das folhas jovens e brotos tenros. Ao sugar a seiva de forma contínua, causam o encarquilhamento, deformação e o amarelamento das folhas, atrasando o crescimento de toda a planta. O maior perigo do pulgão é a sua alta capacidade de transmitir vírus fitopatogênicos perigosos de uma planta para outra.",
        controle: "A liberação de inimigos naturais como larvas de Crisopídeos e pequenas vespinhas do gênero Aphidius funciona muito bem. Pulverizações com caldas naturais repelentes, como o extrato de nim ou sabão potássico, ajudam a repelir o inseto sem agredir o meio ambiente ou deixar resíduos químicos nas hortaliças.",
        tags: ["pequeno", "verde", "amassada", "folha", "inseto"],
        imagem: "https://images.unsplash.com/photo-1622383540114-11885f8c8567?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        nome: "Percevejo-Marrom",
        cientifico: "Euschistus heros",
        cultura: "soja",
        sintomas: "É uma das pragas mais prejudiciais para a cultura da soja na fase de formação de vagens. O inseto insere seu aparelho bucal diretamente nos grãos em desenvolvimento para sugar os nutrientes, deixando os grãos murchos, enrugados e escuros. Esse ataque provoca o fenômeno da retenção foliar, onde a planta permanece verde e não seca na época da colheita, atrapalhando as máquinas.",
        controle: "O manejo depende do uso da amostragem semanal na lavoura com o auxílio do pano de batida para monitorar a população. O controle biológico é muito eficiente através da liberação da microvespa Telenomus podisi, que parasita e destrói os ovos do percevejo antes que as ninfas nasçam.",
        tags: ["percevejo", "grão", "picada", "cheiro", "marrom", "soja"],
        imagem: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        nome: "Ácaro-Rajado",
        cientifico: "Tetranychus urticae",
        cultura: "hortalicas",
        sintomas: "Essa minúscula aranha ataca a parte inferior das folhas, tecendo teias muito finas sob as quais se esconde e se protege. Ao raspar o tecido vegetal para se alimentar, provoca o aparecimento de pequenas manchas esbranquiçadas ou amareladas na face superior. Com o avanço do ataque, as folhas ganham um aspecto bronzeado e seco, caindo logo em seguida.",
        controle: "O controle biológico mais eficiente é feito com a introdução de ácaros predadores da família Phytoseiidae, que se alimentam do ácaro-rajado. Manter a umidade do canteiro alta e aplicar enxofre solúvel ou óleo mineral ajuda a quebrar a reprodução dessa praga em períodos de seca.",
        tags: ["teia", "bronzeado", "pequeno", "aranha", "folha"],
        imagem: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        nome: "Tripes",
        cientifico: "Frankliniella occidentalis",
        cultura: "hortalicas",
        sintomas: "Insetos raspadores muito pequenos que atacam folhas, flores e frutos jovens de várias culturas. A raspagem constante deixa as folhas com manchas prateadas brilhantes e pequenas pontuações pretas, que são as fezes do inseto. O ataque em flores causa o aborto delas, e nos frutos gera deformações severas e cicatrizes que reduzem totalmente o valor comercial.",
        controle: "O uso de percevejos predadores do gênero Orius é um excelente método de controle biológico na horta. Também é recomendada a aplicação de fungos benéficos como Metarhizium anisopliae e a eliminação constante de plantas daninhas ao redor dos canteiros que servem de abrigo.",
        tags: ["prata", "deformado", "risco", "pequeno", "inseto"],
        imagem: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        nome: "Cigarrinha-do-milho",
        cientifico: "Dalbulus maidis",
        cultura: "milho",
        sintomas: "Este pequeno inseto saltador suga a seiva das folhas do milho, mas o principal problema é que ela transmite microrganismos perigosos chamados molicutes. Esses patógenos causam a doença do enfezamento, deixando as folhas avermelhadas ou amareladas a partir das pontas. A planta tem seu crescimento totalmente travado, as raízes apodrecem e as espigas ficam pequenas e mal formadas.",
        controle: "O controle foca no tratamento inicial das sementes e na eliminação do 'milho tiguera' (plantas voluntárias que nascem sozinhas no campo). Pulverizações com o fungo Beauveria bassiana associadas à liberação da vespinha de ovos Anagrus ajudam a reduzir a população da cigarrinha.",
        tags: ["vermelho", "pequeno", "amarelo", "enfezado", "pula", "milho"],
        imagem: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10,
        nome: "Percevejo-Barriga-Verde",
        cientifico: "Diceraeus furcatus",
        cultura: "milho",
        sintomas: "Ataca as plântulas de milho logo após a germinação, perfurando a base do caule ainda jovem. Quando as folhas crescem e se abrem, exibem furos perfeitamente simétricos em linha horizontal com bordas amareladas, conhecido como efeito charuto. Plantas muito atacadas sofrem deformações, ficam atrofiadas, perfilham excessivamente ou simplesmente tombam e morrem.",
        controle: "A principal estratégia é realizar um tratamento de sementes eficiente para proteger a planta nos primeiros 20 dias após a emergência. Também deve-se monitorar a palhada antes do plantio e preservar predadores naturais como aranhas e besouros que consomem as ninfas.",
        tags: ["furo", "rasgado", "percevejo", "linha", "folha", "milho"],
        imagem: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 11,
        nome: "Lagarta-Falsa-Medideira",
        cientifico: "Chrysodeixis includens",
        cultura: "soja",
        sintomas: "Esta lagarta recebe esse nome porque se locomove dobrando o corpo em forma de arco, como se estivesse medindo palmos. Ela se alimenta das folhas da soja consumindo apenas o tecido macio (limbo) e deixando as nervuras principais intactas. Esse padrão de ataque deixa a folha com um aspecto rendilhado transparente, destruindo a área fotossintética.",
        controle: "O manejo biológico é altamente eficiente utilizando pulverizações com o Baculovirus chrysodeixis ou com formulações comerciais de Bacillus thuringiensis. O monitoramento constante impede que a praga atinja o terço médio da planta, preservando a estrutura biológica da lavoura.",
        tags: ["renda", "lagarta", "soja", "medir", "falsa"],
        imagem: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 12,
        nome: "Tamanduá-da-soja",
        cientifico: "Sternechus subsignatus",
        cultura: "soja",
        sintomas: "Tanto o besouro adulto quanto a larva causam danos severos raspando o caule da soja para se alimentar e fazer a postura dos ovos. Essa raspagem contínua faz com que o caule fique desfiado, inchado e forme uma estrutura chamada galha. O tecido enfraquecido perde a resistência mecânica, fazendo com que a planta quebre facilmente com a ação do vento.",
        controle: "Recomenda-se fazer a rotação de culturas utilizando espécies que não sejam hospedeiras da praga, como o milho ou sorgo. A aplicação direcionada do fungo biológico Beauveria bassiana no sulco de plantio ataca as larvas que hibernam no solo, reduzindo a população para o ciclo seguinte.",
        tags: ["quebrado", "haste", "raspado", "besouro", "caule", "soja"],
        imagem: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
    },{
        id: 13,
        nome: "Bicudo-do-algodoeiro",
        cientifico: "Anthonomus grandis",
        cultura: "hortalicas",
        sintomas: "Este pequeno besouro ataca diretamente os botões florais das plantas. Ele perfura a estrutura para se alimentar e depositar seus ovos, fazendo com que os botões fiquem amarelados e caiam prematuramente antes de abrir. O ataque destrói a capacidade de frutificação da planta, gerando prejuízos massivos na produção final e deixando os ramos completamente vazios.",
        controle: "O controle exige a destruição rigorosa de todos os restos culturais logo após a colheita para eliminar os abrigos do inseto. Recomenda-se também a instalação de armadilhas com feromônios nas bordas da lavoura para monitorar a chegada da praga e o uso do fungo Beauveria bassiana.",
        tags: ["furo", "queda", "flor", "botão", "besouro"],
        imagem: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 14,
        nome: "Mosca-Branca",
        cientifico: "Bemisia tabaci",
        cultura: "soja",
        sintomas: "Pequenos insetos brancos que vivem agrupados na face inferior das folhas, onde sugam grandes quantidades de seiva. Esse processo enfraquece a planta, deixando as folhas murchas e amareladas. Além disso, elas eliminam uma substância pegajosa que cobre a folha e favorece o crescimento do fungo da fumagina, uma camada preta que impede a fotossíntese.",
        controle: "O manejo biológico é muito eficiente com o uso de fungos entomopatogênicos como Aschersonia aleyrodis e Beauveria bassiana, que infectam os insetos. Também funciona muito bem a instalação de armadilhas adesivas amarelas na lavoura e a preservação de predadores naturais como as joaninhas.",
        tags: ["branco", "inseto", "melaço", "preto", "voa", "soja"],
        imagem: "https://images.unsplash.com/photo-1599591452668-3f5f84719001?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 15,
        nome: "Lagarta-da-Espiga",
        cientifico: "Helicoverpa zea",
        cultura: "milho",
        sintomas: "A lagarta penetra na espiga de milho logo após o surgimento dos estilos-estigmas (os cabelos do milho) e passa a se alimentar dos grãos em desenvolvimento na ponta da espiga. Ela destrói os grãos novos e deixa uma trilha de excrementos. O dano abre portas para a entrada de umidade e fungos causadores de podridões, estragando o alimento por completo.",
        controle: "Utiliza-se o controle biológico com a liberação de vespinhas do gênero Trichogramma, que destroem os ovos da praga antes das lagartas nascerem. A aplicação de bioinseticidas à base de vírus (HzSNPV) ou Bacillus thuringiensis diretamente nos cabelos do milho também apresenta ótimos resultados.",
        tags: ["espiga", "grão", "cabelo", "lagarta", "podre", "milho"],
        imagem: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 16,
        nome: "Nematóide das Galhas",
        cientifico: "Meloidogyne incognita",
        cultura: "hortalicas",
        sintomas: "Estes vermes microscópicos atacam o sistema radicular das plantas debaixo da terra. Ao invadirem as raízes, eles liberam substâncias que provocam o crescimento anormal do tecido, formando pequenos caroços conhecidos como galhas. Isso destrói os vasos que transportam água, fazendo com que a planta fique raquítica, murcha nas horas mais quentes e com folhas amareladas.",
        controle: "O manejo envolve a rotação de culturas utilizando plantas não hospedeiras, como a Crotalária ou o Cravo-de-defunto (Marigold), que limpam o solo naturalmente. Também é recomendada a aplicação de produtos biológicos à base do fungo Paecilomyces lilacinus, um inimigo natural que ataca os ovos do nematóide.",
        tags: ["raiz", "caroço", "terra", "murcha", "amarelo"],
        imagem: "https://images.unsplash.com/photo-1595333555231-ca59a3939634?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 17,
        nome: "Mofo Branco",
        cientifico: "Sclerotinia sclerotiorum",
        cultura: "soja",
        sintomas: "Uma doença fúngica devastadora que começa com manchas que parecem encharcadas de água nas hastes e ramos inferiores. Rapidamente, essas manchas são cobertas por uma massa de algodão muito branca, que é o micélio do fungo. Com o tempo, formam-se pequenas estruturas pretas e duras no caule, que seca por completo e causa a morte prematura da planta.",
        controle: "Exige o uso de sementes totalmente limpas e sadias, além da cobertura do solo com palhada (plantio direto) para criar uma barreira física contra o fungo. O controle biológico mais eficiente é a aplicação do fungo benéfico Trichoderma harzianum diretamente no solo para destruir as estruturas pretas da doença.",
        tags: ["algodão", "branco", "preto", "caule", "seco", "soja"],
        imagem: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 18,
        nome: "Vaquinha Verde-Amarela",
        cientifico: "Diabrotica speciosa",
        cultura: "hortalicas",
        sintomas: "O besouro adulto alimenta-se ativamente das folhas, brotos e flores das hortaliças, deixando furos arredondados por toda a extensão foliar e reduzindo a área de fotossíntese. O maior problema, porém, ocorre no solo: as larvas atacam as raízes das plantas novas, cortando os pelos absorventes e impedindo que o vegetal consiga absorver nutrientes e água.",
        controle: "Recomenda-se o uso do fungo Beauveria bassiana pulverizado nas plantas para eliminar os adultos. Para controlar as larvas escondidas debaixo da terra, pode ser feita a aplicação de nematoides benéficos do gênero Heterorhabditis, que buscam e eliminam as larvas de forma natural.",
        tags: ["furo", "besouro", "folha", "raiz", "verde", "amarelo"],
        imagem: "https://images.unsplash.com/photo-1615729197989-510396701367?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 19,
        nome: "Broca-do-Colmo",
        cientifico: "Diatraea saccharalis",
        cultura: "milho",
        sintomas: "A lagarta perfura a casca externa do caule e penetra no interior do colmo do milho, onde cava longas galerias internas. Esse processo destrói os canais que transportam a seiva da planta, enfraquecendo a estrutura física do caule. Como resultado, o milho quebra muito facilmente com qualquer vento forte e as espigas não conseguem se desenvolver por falta de energia.",
        controle: "O principal método biológico é a liberação massiva da microvespa Cotesia flavipes na lavoura, que localiza e elimina as lagartas dentro dos caules. Também é importante preservar os inimigos naturais, como tesourinhas e formigas predadoras, evitando o uso de inseticidas químicos agressivos.",
        tags: ["furo", "caule", "dentro", "quebrado", "lagarta", "milho"],
        imagem: "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 20,
        nome: "Oídio da Soja",
        cientifico: "Erysiphe diffusa",
        cultura: "soja",
        sintomas: "Esta doença se caracteriza por cobrir a superfície das folhas com uma fina camada ou poeira esbranquiçada que lembra amido ou mofo. Conforme a infecção avança, essa cobertura impede a entrada de luz solar, fazendo com que as folhas fiquem amareladas, sequem e caiam muito antes da hora. Isso reduz drasticamente o tamanho e a qualidade dos grãos de soja colhidos.",
        controle: "A melhor estratégia é a utilização de variedades de soja geneticamente resistentes a essa doença. Em lavouras suscetíveis, realiza-se a aplicação preventiva de enxofre solúvel ou fungicidas específicos logo no início dos primeiros sintomas de poeira nas folhas inferiores.",
        tags: ["pó", "branco", "folha", "fungo", "seco", "soja"],
        imagem: "https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 21,
        nome: "Lagarta-Rosca",
        cientifico: "Agrotis ipsilon",
        cultura: "milho",
        sintomas: "Esta lagarta passa o dia escondida sob a terra ou restos de plantas e sai à noite para atacar. Ela corta o caule das plântulas jovens de milho bem rente ao nível do solo, agindo como uma tesoura. Uma única lagarta pode derrubar várias plantas em uma única noite, causando falhas graves nas linhas de plantio e reduzindo o estande da lavoura de forma severa.",
        controle: "O controle foca em manter o solo limpo de plantas daninhas antes do plantio para tirar o alimento inicial da praga. Aplica-se também o controle biológico com pulverizações noturnas contendo o fungo Metarhizium anisopliae ou bactérias Bacillus thuringiensis direcionadas à base das plantas.",
        tags: ["cortado", "terra", "noite", "lagarta", "caído", "milho"],
        imagem: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 22,
        nome: "Queima do Fio",
        cientifico: "Pellicularia koleroga",
        cultura: "hortalicas",
        sintomas: "O fungo ataca as folhas e ramos formando uma espécie de teia ou fio castanho que prende as folhas mortas aos ramos. As folhas infectadas secam rapidamente, ganham uma coloração escura e morrem, mas continuam penduradas na planta presas por esses fios fúngicos. Isso destrói a copa da planta e impede qualquer brotação nova saudável.",
        controle: "O manejo exige a realização de podas de limpeza para remover e queimar todas as partes afetadas do vegetal, melhorando a circulação de ar interna. Pulverizações com calda bordalesa ou produtos biológicos à base de Bacillus subtilis ajudam a conter o avanço do fungo nos ramos sadios.",
        tags: ["teia", "fio", "pendurado", "seco", "folha"],
        imagem: "https://images.unsplash.com/photo-1622383540114-11885f8c8567?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 23,
        nome: "Lagarta-militar",
        cientifico: "Spodoptera eridania",
        cultura: "soja",
        sintomas: "Uma lagarta muito voraz que ataca tanto as folhas quanto as estruturas reprodutivas da soja. Ela come grandes áreas das folhas rapidamente e perfura diretamente as vagens para se alimentar dos grãos macios em formação. Suas lesões nas vagens expõem o interior da planta à entrada de fungos da podridão, destruindo diretamente o rendimento econômico.",
        controle: "O controle é feito utilizando o manejo integrado com monitoramento por armadilhas de feromônio. Recomenda-se o controle biológico através de aplicações de vírus específicos (SeMNPV) e bactérias Bacillus thuringiensis, que atacam o sistema digestivo da lagarta sem prejudicar outros insetos.",
        tags: ["comer", "vagem", "furo", "lagarta", "grão", "soja"],
        imagem: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 24,
        nome: "Gorgulho-da-vagem",
        cientifico: "Rhyssomatus subtilis",
        cultura: "soja",
        sintomas: "O besouro adulto perfura os tecidos das vagens de soja para se alimentar e realizar a postura. As larvas nascem dentro da vagem e passam a consumir inteiramente os grãos em crescimento. As vagens atacadas ficam com marcas escuras cicatrizadas na casca externa, abrem-se antes do tempo ou simplesmente caem no chão sem nenhum grão aproveitável dentro.",
        controle: "Recomenda-se fazer a rotação de culturas com gramíneas (como o milho) e realizar o preparo do solo em épocas corretas para expor as larvas que hibernam na terra ao sol e aos pássaros predadores. A aplicação do fungo Beauveria bassiana ajuda a combater os besouros adultos.",
        tags: ["vagem", "grão", "furo", "besouro", "larva", "soja"],
        imagem: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
    },{
        id: 25,
        nome: "Mosca-das-Frutas",
        cientifico: "Anastrepha fraterculus",
        cultura: "hortalicas",
        sintomas: "As moscas adultas perfuram a casca dos frutos maduros ou em crescimento para depositar seus ovos no interior. Quando as larvas nascem, elas se alimentam diretamente da polpa, acelerando o processo de apodrecimento interno e fazendo com que o fruto mude de cor e caia no chão antes do tempo. Esse ataque estraga totalmente a qualidade do alimento, inviabilizando qualquer tipo de consumo ou venda.",
        controle: "O manejo consiste na instalação de armadilhas do tipo caça-moscas com atrativos alimentares à base de suco de frutas ou proteína hidrolisada ao redor da plantação. Também é fundamental recolher e destruir os frutos que caíram no chão para evitar que as larvas entrem na terra e continuem o ciclo de reprodução.",
        tags: ["fruto", "apodrece", "larva", "queda", "picada"],
        imagem: "https://images.unsplash.com/photo-1615729197989-510396701367?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 26,
        nome: "Broca-do-Fruto",
        cientifico: "Neoleucinodes elegantalis",
        cultura: "hortalicas",
        sintomas: "A lagarta desta mariposa entra nos frutos (como o tomate e o pimentão) logo após a florada, deixando um minúsculo furo quase invisível na casca. Ela se desenvolve comendo as sementes e a polpa por dentro, preenchendo o interior com detritos. Quando termina de crescer, ela abre um buraco maior para sair, deixando marcas escuras e uma porta aberta para fungos apodrecerem o fruto.",
        controle: "Recomenda-se fazer a catação manual diária e a destruição imediata de todos os frutos que apresentem sinais de broca. O uso do controle biológico com pulverizações do bioinseticida Bacillus thuringiensis foca em eliminar as lagartas recém-nascidas antes que elas consigam perfurar a casca protetora do fruto.",
        tags: ["tomate", "furo", "fruto", "dentro", "melaço"],
        imagem: "https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 27,
        nome: "Antracnose",
        cientifico: "Colletotrichum gloeosporioides",
        cultura: "hortalicas",
        sintomas: "É uma doença fúngica que causa o surgimento de manchas escuras, circulares e visivelmente deprimidas (com aspecto afundado) em folhas, ramos e frutos. Em condições de alta umidade, o centro dessas lesões ganha uma coloração rosada ou alaranjada, que são as massas de esporos do fungo se espalhando. A infecção enfraquece os tecidos da planta, estragando os frutos e secando os ramos novos.",
        controle: "O manejo exige o uso rigoroso de sementes sadias e certificadas, além de evitar o plantio em áreas com acúmulo excessivo de umidade. O tratamento preventivo e o controle biológico podem ser feitos usando pulverizações com calda bordalesa ou produtos baseados no fungo Trichoderma harzianum para proteger as plantas.",
        tags: ["mancha", "preto", "fundo", "podre", "fungo"],
        imagem: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 28,
        nome: "Gorgulho-do-Milho",
        cientifico: "Sitophilus zeamais",
        cultura: "milho",
        sintomas: "Este pequeno besouro perfura os grãos de milho que já foram colhidos e estão armazenados nos silos ou sacarias. A fêmea coloca os ovos dentro do grão, e as larvas se alimentam de todo o conteúdo interno rico em amido, reduzindo o milho a um pó esbranquiçado. O ataque diminui drasticamente o peso dos grãos, destrói o valor nutritivo e destrói o poder de germinação das sementes.",
        controle: "O controle exige uma limpeza e desinfecção profundas das estruturas dos silos antes de guardar a nova colheita. É essencial manter o milho armazenado com baixos níveis de umidade e temperatura controlada, além de utilizar o expurgo com produtos recomendados ou terra de diatomáceas para proteger os grãos.",
        tags: ["pó", "furo", "grão", "silo", "besouro"],
        imagem: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 29,
        nome: "Percevejo-Verde-Pequeno",
        cientifico: "Piezodorus guildinii",
        cultura: "soja",
        sintomas: "Ele insere seu estilete bucal diretamente nas vagens da soja para sugar os nutrientes dos grãos em formação. Esse processo causa o aborto das vagens mais novas e deforma os grãos maiores, que ficam murchos, pretos e enrugados. Além de reduzir o peso da colheita, a picada introduz fungos que apodrecem a semente, comprometendo o valor comercial e o uso do grão para plantio.",
        controle: "O monitoramento deve ser feito semanalmente através do pano de batida nas linhas de cultivo para contar a quantidade de insetos. O controle biológico é o método mais recomendado por meio da liberação da microvespa Telenomus podisi, um inimigo natural eficiente que destrói os ovos do percevejo no campo.",
        tags: ["vagem", "enrugado", "percevejo", "verde", "grão"],
        imagem: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 30,
        nome: "Lagarta-da-Soja",
        cientifico: "Anticarsia gemmatalis",
        cultura: "soja",
        sintomas: "As lagartas se alimentam ativamente das folhas da soja, começando pelas partes mais tenras localizadas no topo da planta. Conforme crescem, seu apetite aumenta de forma voraz, sendo capazes de devorar todo o tecido verde da folha e deixando apenas as nervuras principais duras. Essa desfolha severa reduz a capacidade da planta de fazer fotossíntese, travando o crescimento e a produção das vagens.",
        controle: "O manejo integrado prioriza o uso do controle biológico através da aplicação do Baculovirus anticarsia, um vírus natural que infecta apenas essa lagarta. Também é muito eficaz a preservação de predadores naturais na área, como aranhas, percevejos benéficos e pássaros que ajudam no controle populacional.",
        tags: ["comer", "folha", "lagarta", "soja", "pelada"],
        imagem: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 31,
        nome: "Pulgão-do-Milho",
        cientifico: "Rhopalosiphum maidis",
        cultura: "milho",
        sintomas: "Estes pequenos insetos vivem aglomerados em grandes colônias escuras localizadas dentro do cartucho e nas folhas superiores do milho. Ao sugar a seiva, eles liberam continuamente uma substância pegajosa e adocicada chamada melaço. Esse melaço cobre a superfície das folhas e atrai o fungo da fumagina, criando uma crosta preta que bloqueia o sol e prejudica a polinização da espiga.",
        controle: "A principal forma de combate é manter e proteger as populações de inimigos naturais que já existem no ecossistema, como joaninhas e larvas de crisopídeos. Se a infestação estiver muito alta, podem ser feitas pulverizações com caldas biológicas repelentes à base de óleo de nim ou sabão potássico na lavoura.",
        tags: ["grudado", "melaço", "preto", "inseto", "cartucho"],
        imagem: "https://images.unsplash.com/photo-1622383540114-11885f8c8567?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 32,
        nome: "Ácaro da Leprose",
        cientifico: "Brevipalpus phoenicis",
        cultura: "hortalicas",
        sintomas: "Este minúsculo ácaro ataca os ramos, folhas e frutos, agindo como o principal transmissor do vírus da leprose. As áreas atacadas desenvolvem manchas de coloração marrom-escura cercadas por um halo amarelado brilhante. Com o avanço da infecção, os ramos começam a secar a partir das pontas e ocorre uma queda massiva de folhas e frutos, enfraquecendo a estrutura geral do vegetal.",
        controle: "O manejo preventivo foca na realização de podas de limpeza constantes para eliminar e queimar todos os ramos que mostrem sintomas da doença. No controle biológico, estimula-se a multiplicação de ácaros predadores fitoseídeos, que caçam e se alimentam naturalmente do ácaro da leprose no campo.",
        tags: ["mancha", "amarelo", "queda", "pequeno", "ramo"],
        imagem: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 33,
        nome: "Tombamento (Damping-off)",
        cientifico: "Pythium spp.",
        cultura: "hortalicas",
        sintomas: "Esta doença fúngica ataca as sementes em germinação e as plântulas recém-nascidas de hortaliças. O fungo causa uma lesão escura que estrangula a base do delicado caule da planta jovem bem rente ao nível do solo. Sem sustentação mecânica, a plantinha tomba sobre a terra e morre rapidamente, gerando falhas severas nos canteiros de produção ou nas bandejas de mudas.",
        controle: "Para prevenir o problema, deve-se evitar o excesso de irrigação e usar substratos limpos com boa drenagem de água. O controle biológico é extremamente eficiente através do tratamento prévio das sementes com o fungo benéfico Trichoderma, que cria uma barreira protetora ao redor das raízes.",
        tags: ["caído", "morre", "filhote", "caule", "estrangulado"],
        imagem: "https://images.unsplash.com/photo-1599591452668-3f5f84719001?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 34,
        nome: "Cercosporiose",
        cientifico: "Cercospora sojina",
        cultura: "soja",
        sintomas: "Também conhecida como Mancha-Olho-de-Rã, esta doença ataca as folhas da soja provocando pequenas lesões circulares de centro cinza-claro e bordas avermelhadas. Conforme as manchas aumentam, elas cobrem grandes áreas do tecido foliar, fazendo com que a folha fique completamente seca e caia antes do tempo. Isso reduz a taxa de fotossíntese e prejudica o desenvolvimento dos grãos.",
        controle: "A melhor forma de controle é realizar o plantio de variedades ou cultivares de soja que apresentem resistência genética à doença. Também recomenda-se praticar a rotação de culturas com plantas não hospedeiras (como o milho) e aplicar tratamentos biológicos preventivos nas sementes de cultivo.",
        tags: ["olho", "mancha", "vermelho", "cinza", "folha"],
        imagem: "https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 35,
        nome: "Lagarta-Elasmo",
        cientifico: "Elasmopalpus lignosellus",
        cultura: "milho",
        sintomas: "A lagarta ataca as plantas jovens de milho logo após a emergência, perfurando o caule na altura do colo, logo abaixo da superfície da terra. Ela constrói um pequeno casulo feito de teia e grãos de areia grudados na entrada do furo para se proteger. O dano interno destrói as folhas centrais novas, causando o sintoma conhecido como 'coração morto', onde a planta murcha, seca e cai sem chances de recuperação.",
        controle: "A estratégia ideal envolve a manutenção de uma boa umidade no solo através do sistema de plantio direto sobre palhada, pois a praga prefere solos secos e quentes. O tratamento biológico protetor das sementes e o uso de inimigos naturais como besouros predadores ajudam a diminuir os ataques iniciais.",
        tags: ["broca", "terra", "murcha", "miolo", "lagarta"],
        imagem: "https://images.unsplash.com/photo-1595333555231-ca59a3939634?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 36,
        nome: "Mancha-Alvo",
        cientifico: "Corynespora cassiicola",
        cultura: "soja",
        sintomas: "Esta doença fúngica causa lesões circulares de cor castanha nas folhas da soja, apresentando anéis concêntricos concêntricos que lembram o desenho de um alvo de tiro. O avanço da infecção faz com que grandes áreas da folha amarelem e sequem, resultando em uma forte queda precoce das folhas inferiores. Esse desfolhamento compromete o acúmulo de energia e o enchimento final das vagens de soja.",
        controle: "O manejo integrado inclui a utilização de cultivares comerciais que tenham boa tolerância ou resistência genética ao fungo. Recomenda-se também realizar a rotação de culturas no campo de plantio com espécies de gramíneas que quebram o ciclo de vida do fungo, além de manter um espaçamento correto entre as linhas.",
        tags: ["alvo", "roda", "mancha", "marrom", "folha"],
        imagem: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80"
    },{
        id: 37,
        nome: "Broca-do-Colmo-do-Sorgo",
        cientifico: "Diatraea saccharalis (Sorgo)",
        cultura: "milho",
        sintomas: "A lagarta abre furos na casca do colmo e se aloja na parte interna da planta, cavando galerias verticais que interrompem o fluxo de água e nutrientes. Esse processo debilita a estrutura do colmo, deixando a planta fraca e propensa a quebrar com ventos fortes. Além disso, o ataque causa o secamento das folhas superiores e impede a formação completa dos grãos na panícula.",
        controle: "A principal forma de combate é o controle biológico com a liberação da microvespa Cotesia flavipes, que parasita as lagartas dentro do colmo de forma muito eficiente. Recomenda-se também a eliminação de restos culturais após a colheita para reduzir os abrigos onde a praga possa passar o inverno.",
        tags: ["furo", "caule", "dentro", "quebrado", "lagarta"],
        imagem: "https://images.unsplash.com/photo-1595333555231-ca59a3939634?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 38,
        nome: "Lagarta-das-Vagens",
        cientifico: "Spodoptera frugiperda (Soja)",
        cultura: "soja",
        sintomas: "Essa lagarta migra para as estruturas reprodutivas da soja assim que as vagens começam a se formar no campo. Ela perfura a casca externa da vagem para comer diretamente as sementes verdes e macias em desenvolvimento, destruindo o potencial de colheita. As aberturas feitas por ela facilitam a entrada de umidade e fungos oportunistas, gerando o apodrecimento completo de toda a vagem.",
        controle: "O manejo biológico integrado utiliza pulverizações com o vírus biológico SfNPV ou formulações comerciais contendo a bactéria Bacillus thuringiensis. O monitoramento constante por meio do pano de batida ajuda a identificar o momento exato da aplicação, antes que as lagartas entrem profundamente nas vagens.",
        tags: ["vagem", "furo", "lagarta", "grão", "soja"],
        imagem: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 39,
        nome: "Crestamento Bacteriano",
        cientifico: "Xanthomonas axonopodis",
        cultura: "soja",
        sintomas: "Esta doença bacteriana causa pequenas manchas escuras com aspecto encharcado de água nas folhas inferiores da soja, cercadas por um halo amarelado. Com o tempo, essas manchas aumentam, ficam marrons e o centro seca, tornando o tecido da folha quebradiço e rasgado. Em ataques severos, ocorre uma forte desfolha precoce que prejudica severamente a fotossíntese.",
        controle: "Como não existem tratamentos químicos curativos eficientes para bactérias no campo, o manejo foca no uso preventivo de sementes certificadas e livres da doença. Também é recomendado realizar a rotação de culturas por pelo menos dois anos com plantas não hospedeiras e evitar o trabalho na lavoura quando as folhas estiverem úmidas.",
        tags: ["mancha", "amarelo", "rasgado", "folha", "bactéria", "soja"],
        imagem: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 40,
        nome: "Ácaro-Branco",
        cientifico: "Polyphagotarsonemus latus",
        cultura: "hortalicas",
        sintomas: "Estes ácaros microscópicos atacam os brotos novos e a face inferior das folhas mais jovens das hortaliças. A sucção contínua de seiva injeta toxinas que fazem as folhas se dobrarem para baixo, ficando duras, quebradiças e com um aspecto brilhante ou espelhado. O crescimento de ramos e frutos novos é totalmente travado, causando deformações severas na estrutura da planta.",
        controle: "O controle biológico é altamente eficiente com a introdução de ácaros predadores da família Phytoseiidae nos canteiros afetados. Também recomenda-se manter uma boa umidade na área de plantio e realizar a aplicação de enxofre solúvel ou óleo de nim em pulverizações direcionadas aos brotos novos.",
        tags: ["brilhante", "enrolado", "pequeno", "boto", "folha"],
        imagem: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 41,
        nome: "Podridão-da-Raiz",
        cientifico: "Phytophthora sojae",
        cultura: "soja",
        sintomas: "O patógeno ataca o sistema radicular e a base do caule da soja, causando o escurecimento e o apodrecimento das raízes. Na parte aérea, as folhas murcham, ficam amarelas e secam, permanecendo presas aos ramos mesmo após a morte da planta. O caule exibe uma lesão castanho-escura que sobe a partir do solo, impedindo a passagem de água e matando o vegetal reboleiras.",
        controle: "A principal medida de controle é melhorar a drenagem do solo, evitando áreas compactadas onde a água fica acumulada, já que o fungo se espalha pela umidade. Recomenda-se o plantio de cultivares geneticamente resistentes e o tratamento biológico de sementes com fungos do gênero Trichoderma.",
        tags: ["raiz", "podre", "caule", "murcha", "terra", "soja"],
        imagem: "https://images.unsplash.com/photo-1599591452668-3f5f84719001?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 42,
        nome: "Lagarta-do-Trigo",
        cientifico: "Pseudaletia sequax",
        cultura: "milho",
        sintomas: "Embora comum no trigo, esta lagarta ataca lavouras de milho recém-emergidas, alimentando-se vorazmente das folhas a partir das bordas para o centro. Durante o dia ela fica escondida debaixo da palhada ou torrões de terra, saindo à noite para comer. Em altas infestações, ela pode devorar plantas inteiras em poucas horas, deixando apenas os caules mais duros de pé.",
        controle: "O controle foca no monitoramento da palhada antes do plantio e na preservação de inimigos naturais como besouros predadores e vespas parasitoides. Pulverizações noturnas com bioinseticidas à base de Bacillus thuringiensis ou isolados de vírus biológicos apresentam excelente eficiência na proteção inicial.",
        tags: ["comer", "folha", "noite", "lagarta", "terra"],
        imagem: "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 43,
        nome: "Mancha de Alternaria",
        cientifico: "Alternaria solani",
        cultura: "hortalicas",
        sintomas: "Esta doença fúngica ataca folhas, caules e frutos de olerícolas (como tomate e batata), formando manchas circulares de cor marrom-escura. As manchas apresentam anéis concêntricos pretos que lembram um alvo e são cercadas por um halo amarelo. Conforme a doença avança, as folhas secam completamente e caem, deixando os frutos expostos a queimaduras do sol.",
        controle: "Recomenda-se realizar a rotação de culturas com plantas gramíneas e manter os canteiros limpos, eliminando folhas velhas e restos de podas. O controle biológico pode ser feito com pulverizações baseadas na bactéria benéfica Bacillus subtilis ou com o uso preventivo de calda bordalesa.",
        tags: ["alvo", "mancha", "marrom", "amarelo", "folha", "fungo"],
        imagem: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 44,
        nome: "Percevejo-Castanho",
        cientifico: "Scaptocoris castanea",
        cultura: "milho",
        sintomas: "Este percevejo vive enterrado no solo e ataca diretamente as raízes do milho, sugando a seiva e injetando toxinas prejudiciais. O sintoma na parte aérea aparece como um forte amarelamento das folhas, murchamento e atraso severo no crescimento geral da planta. Ao caminhar pela área afetada, é possível sentir um cheiro forte e característico liberado pelo inseto.",
        controle: "O manejo exige o preparo profundo do solo com aração e gradagem durante períodos secos para expor os insetos ao calor do sol e aos pássaros predadores. A aplicação de fungos biológicos como Metarhizium anisopliae direcionada ao sulco de plantio ajuda a infectar e reduzir a população subterrânea.",
        tags: ["raiz", "terra", "cheiro", "amarelo", "murcha", "percevejo"],
        imagem: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 45,
        nome: "Podridão Vermelha da Raiz",
        cientifico: "Fusarium tucumaniae",
        cultura: "soja",
        sintomas: "Conhecida popularmente como Síndrome da Morte Súbita, causa manchas amarelas entre as nervuras das folhas da soja que evoluem para uma secagem rápida (necrose). As folhas morrem e caem, mas os pecíolos continuam presos aos ramos. Ao arrancar a planta afetada, nota-se que as raízes principais estão apodrecidas e exibem uma coloração levemente avermelhada ou azulada.",
        controle: "A melhor estratégia é evitar a compactação do solo e realizar uma boa rotação de culturas com milho ou pastagens para quebrar o ciclo do fungo. O tratamento biológico de sementes com isolados de Trichoderma harzianum atua colonizando as raízes e impedindo a entrada desse patógeno agressivo.",
        tags: ["raiz", "vermelho", "murcha", "folha", "podre", "soja"],
        imagem: "https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 46,
        nome: "Murcha de Fusário",
        cientifico: "Fusarium oxysporum",
        cultura: "hortalicas",
        sintomas: "Este fungo de solo entra pelas raízes das hortaliças e coloniza os vasos internos que transportam a seiva. O primeiro sintoma visível é o murchamento das folhas nas horas mais quentes do dia, seguido por um amarelamento que começa de baixo para cima. Se cortar o caule longitudinalmente, nota-se que os canais internos estão com uma coloração marrom-escura.",
        controle: "Exige o uso de mudas sadias produzidas em substratos esterilizados e a escolha de variedades comerciais com resistência genética ao fungo. Aplica-se o controle biológico incorporando a bactéria Bacillus subtilis ao solo para competir com o patógeno e proteger o sistema radicular.",
        tags: ["murcha", "dentro", "caule", "amarelo", "raiz", "fungo"],
        imagem: "https://images.unsplash.com/photo-1615729197989-510396701367?auto=format&fit=crop&w=800&q=80"
    }
];

// ==========================================================================
// FUNÇÃO PARA CRIAR E MOSTRAR OS CARDS NA TELA (CORRIGIDA)
// ==========================================================================
function renderizarCards(listaDePragas) {
    const grid = document.getElementById("pragasGrid");
    
    // Se o grid não existir na tela, para o código para não dar erro
    if (!grid) {
        console.error("Erro: O elemento 'pragasGrid' não foi encontrado no HTML.");
        return;
    }

    // Limpa o grid antes de desenhar para não duplicar os cartões
    grid.innerHTML = "";

    // Se a busca não encontrar nada, mostra um aviso amigável
    if (listaDePragas.length === 0) {
        grid.innerHTML = `<p class="text-gray-500 dark:text-gray-400 text-center col-span-full py-8">Nenhuma praga ou sintoma encontrado com esse termo.</p>`;
        return;
    }

    // Passa por cada praga da lista recebida e monta o HTML
    listaDePragas.forEach(praga => {
        const card = document.createElement("div");
        card.className = "bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden border border-gray-100 dark:border-gray-700 transition-all hover:shadow-lg";

        card.innerHTML = `
            <img src="${praga.imagem}" alt="${praga.nome}" class="w-full h-48 object-cover" onerror="this.src='https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80'">
            <div class="p-6">
                <span class="text-xs font-bold uppercase tracking-wider text-green-600 dark:text-green-400">${praga.cultura}</span>
                <h2 class="text-xl font-bold mt-1 text-gray-900 dark:text-white">${praga.nome}</h2>
                <p class="text-xs italic text-gray-500 dark:text-gray-400 mb-4">${praga.cientifico}</p>
                
                <div class="mt-4">
                    <h4 class="text-sm font-bold text-gray-700 dark:text-gray-300">📋 Sintomas:</h4>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">${praga.sintomas}</p>
                </div>

                <div class="mt-4 p-3 bg-green-50 dark:bg-zinc-900 rounded-lg border-l-2 border-green-500">
                    <h4 class="text-sm font-bold text-green-800 dark:text-green-400">🌱 Manejo Biológico:</h4>
                    <p class="text-sm text-green-900 dark:text-gray-300 mt-1">${praga.controle}</p>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// ==========================================================================
// FUNÇÃO DE FILTRAGEM (BUSCA E CATEGORIAS)
// ==========================================================================
function filtrar() {
    const searchInput = document.getElementById('searchInput');
    const filterCultura = document.getElementById('filterCultura');

    // Evita erros caso os elementos do HTML ainda não tenham carregado
    if (!searchInput || !filterCultura) return;

    const termo = searchInput.value.toLowerCase();
    const cultura = filterCultura.value;

    const filtrados = pragas.filter(p => {
        const matchTermo = p.nome.toLowerCase().includes(termo) || 
                           p.sintomas.toLowerCase().includes(termo) ||
                           (p.tags && p.tags.some(t => t.toLowerCase().includes(termo)));
                           
        const matchCultura = cultura === 'todas' || p.cultura === cultura;
        return matchTermo && matchCultura;
    });

    // Envia a lista filtrada correta para a função desenhar na tela
    renderizarCards(filtrados);
}

// ==========================================================================
// INICIALIZAÇÃO SEGURA DO SITE
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Carrega todas as pragas na tela logo de início
    renderizarCards(pragas);

    // 2. Captura os elementos do HTML com segurança
    const searchInput = document.getElementById('searchInput');
    const filterCultura = document.getElementById('filterCultura');

    // 3. Ativa os ouvintes de digitação e clique de filtro
    if (searchInput) searchInput.addEventListener('input', filtrar);
    if (filterCultura) filterCultura.addEventListener('change', filtrar);

    // 4. Configuração do botão do Modo Escuro / Noturno
    const themeToggle = document.getElementById('themeToggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                themeToggle.innerText = "☀️ Modo Diurno";
            } else {
                themeToggle.innerText = "🌙 Modo Noturno";
            }
        });
    } else {
        console.error("Erro: O botão com id 'themeToggle' não foi encontrado no HTML.");
    }
});