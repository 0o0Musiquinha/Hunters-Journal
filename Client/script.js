
//Função para listar as Entradas do Diario
async function listEntrys() {

    axios.get('http://localhost:3000/listEntrys')
        .then((res) => {
            const addEntryHtml = `<button class="add-btn" id="btn_add" onclick="abrirModalAdd()">+</button>`;
            container.innerHTML += addEntryHtml;

            const addHtml = `
                <h3>Formulario de Cadastro</h3>
                <form method="dialog" enctype="multipart/form-data">
                    <label htmlFor="nome">Nome:</label>
                    <input type="text" name="name" id="nameadd" placeholder='Digite o Nome...'/>
                    <br>
                    <label htmlFor="descricao1">Descrição 1:</label>
                    <input type="text" name="descricao1" id="descricao1add" placeholder='Digite a primeira descrição...'/>
                    <br>
                    <label htmlFor="descricao2">Descrição 2:</label>
                    <input type="textfield" name="descricao2" id="descricao2add" placeholder='Digite a segunda descrição...'/>
                    <br>
                    <label htmlFor="img">Imagem:</label>
                    <input name="img" id="imgadd" type="file" accept="image/jpeg, image/png"/>
                    <menu class="menu_dialog">
                        <button class="btn_dialog" id="cancelar">Cancelar</button>
                        <button class="btn_dialog" onclick="addEntry()">Salvar</button>
                    </menu>
                </form>
            `;
            add.innerHTML = addHtml;

            res.data.forEach(entry => {
                //console.log(entry._id)
                const entryhtml = `<button onclick="listUniqueEntry('${entry._id}')" class="btn_lista"><img src="../Server/public/img/${entry.img}" class="avatar" /></button>`;
                /* return `<img src="../Server/public/img/${entry.img}" class="avatar" />` */
                entrys.innerHTML += entryhtml;
            });

            //console.log('almndge')

        })
        .catch((err) => console.log(err))
}


async function addEntry(e) {

    const name = document.getElementById("nameadd").value;
    const descricao1 = document.getElementById("descricao1add").value;
    const descricao2 = document.getElementById("descricao2add").value;
    const img = document.getElementById("imgadd").files[0];

    const dados = new FormData();
    dados.append('name', name);
    dados.append('descricao1', descricao1);
    dados.append('descricao2', descricao2);
    dados.append('img', img);

    axios.post('http://localhost:3000/addEntry', dados)
        .then((res) => {
            console.log('Entrada inserida com sucesso!!')
        })
        .catch((err) => console.log(err))
}

//Função para editar uma entrada do diario
async function editEntry(id, imgantiga) {
    const name = document.getElementById("name").value;
    const descricao1 = document.getElementById("descricao1").value;
    const descricao2 = document.getElementById("descricao2").value;
    const img = document.getElementById("img").files[0];

    const dados = new FormData();
    dados.append('name', name);
    dados.append('descricao1', descricao1);
    dados.append('descricao2', descricao2);
    if (img != undefined) {
        dados.append('img', img);
        dados.append('imgantiga', imgantiga);
    }


    axios.put('http://localhost:3000/editEntry/' + id, dados)
        .then((res) => {
            console.log('Alteração realizada com sucesso');
            /* console.log(res) */
            window.location.reload();
        })
        .catch((err) => console.log(err))

}

async function deleteEntry(id) {
    axios.delete('http://localhost:3000/deleteEntry/' + id)
        .then((res) => {
            console.log('Entrada deletada com sucesso');
            window.location.reload();
        })
        .catch((err) => console.log(err))


}




//Função para listar os detalhes de uma entrada do diario
async function listUniqueEntry(id) {

    axios.get('http://localhost:3000/findUniqueEntry/' + id)
        .then(res => {
            /* console.log(res.data.img) */
            const imgHtml = `<img src="../Server/public/img/${res.data.img}" alt="IMAGEM">`
            img_central.innerHTML = imgHtml;

            const data = res.data;

            const infoHtml = `
                <div>
                    <h1>${data.name}</h1>
                    <p>${data.descricao1}</p>
                </div>
                <hr>
                <div>
                    <p>${data.descricao2}</p>
                </div>
                <div class="actions">
                    <button class="btn" onclick="abrirModalEditar()" >Editar <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M2.5 17.5V13.9583L13.5 2.97917C13.6667 2.82639 13.8508 2.70833 14.0525 2.625C14.2542 2.54167 14.4658 2.5 14.6875 2.5C14.9092 2.5 15.1244 2.54167 15.3333 2.625C15.5422 2.70833 15.7228 2.83333 15.875 3L17.0208 4.16667C17.1875 4.31944 17.3092 4.5 17.3858 4.70833C17.4625 4.91667 17.5006 5.125 17.5 5.33333C17.5 5.55556 17.4619 5.7675 17.3858 5.96917C17.3097 6.17083 17.1881 6.35472 17.0208 6.52083L6.04167 17.5H2.5ZM14.6667 6.5L15.8333 5.33333L14.6667 4.16667L13.5 5.33333L14.6667 6.5Z"
                                fill="white" />
                        </svg></button>
                    <button class="btn" onclick="deleteEntry('${id}')" >Excluir <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M16.6667 5.00001C16.8791 5.00024 17.0834 5.08157 17.2379 5.22738C17.3923 5.37319 17.4852 5.57247 17.4977 5.7845C17.5101 5.99654 17.4412 6.20532 17.3048 6.3682C17.1685 6.53108 16.9751 6.63575 16.7642 6.66084L16.6667 6.66667H16.5992L15.8334 15.8333C15.8334 16.471 15.5898 17.0846 15.1523 17.5486C14.7149 18.0125 14.1166 18.2918 13.4801 18.3292L13.3334 18.3333H6.66672C5.33505 18.3333 4.24672 17.2925 4.17339 16.0417L4.16922 15.9025L3.40005 6.66667H3.33339C3.12099 6.66644 2.91669 6.58511 2.76225 6.4393C2.6078 6.29349 2.51486 6.09421 2.50241 5.88218C2.48996 5.67014 2.55895 5.46136 2.69527 5.29848C2.8316 5.1356 3.02497 5.03093 3.23589 5.00584L3.33339 5.00001H16.6667ZM11.6667 1.66667C12.1087 1.66667 12.5327 1.84227 12.8452 2.15483C13.1578 2.46739 13.3334 2.89131 13.3334 3.33334C13.3332 3.54574 13.2518 3.75003 13.106 3.90448C12.9602 4.05893 12.7609 4.15187 12.5489 4.16431C12.3369 4.17676 12.1281 4.10778 11.9652 3.97145C11.8023 3.83513 11.6976 3.64175 11.6726 3.43084L11.6667 3.33334H8.33339L8.32755 3.43084C8.30247 3.64175 8.19779 3.83513 8.03491 3.97145C7.87204 4.10778 7.66325 4.17676 7.45122 4.16431C7.23918 4.15187 7.0399 4.05893 6.89409 3.90448C6.74829 3.75003 6.66696 3.54574 6.66672 3.33334C6.66659 2.91286 6.82539 2.50787 7.1113 2.19955C7.39721 1.89123 7.78909 1.70237 8.20839 1.67084L8.33339 1.66667H11.6667Z"
                                fill="white" />
                        </svg></button>
                </div>
            `;

            const editarHtml = `
                <h3>Formulario de Edição</h3>
                <form method="dialog">
                    <label htmlFor="nome">Nome:</label>
                    <input type="text" name="name" id="name" placeholder='Digite o Nome...' value="${data.name}"/>
                    <br>
                    <label htmlFor="descricao1">Descrição 1:</label>
                    <input type="text" name="descricao1" id="descricao1" placeholder='Digite a primeira descrição...' value="${data.descricao1}"/>
                    <br>
                    <label htmlFor="descricao2">Descrição 2:</label>
                    <input type="textfield" name="descricao2" id="descricao2" placeholder='Digite a segunda descrição...' value="${data.descricao2}"/>
                    <br>
                    <label htmlFor="img">Imagem:</label>
                    <input type="file" name="img" id="img" />
                    <menu class="menu_dialog">
                        <button class="btn_dialog" id="cancelar">Cancelar</button>
                        <button class="btn_dialog" onclick="editEntry('${id}','${data.img}')">Salvar</button>
                    </menu>
                </form>
            `;

            editar.innerHTML = editarHtml
            infoEntry.innerHTML = infoHtml;
        })
        .catch((err) => console.log(err))
}

//Função para abrir o modal de edição
async function abrirModalEditar(editarHtml) {
    const modal = document.getElementById("editar");

    modal.showModal();

}
//Função para abrir o modal de cadastro
async function abrirModalAdd(editarHtml) {
    const modalAdd = document.getElementById("add");

    modalAdd.showModal();

}


//Função para fechar o modal de edição
async function fecharModalEditar() {
    const modal = document.getElementById("editar");

    modal.close();
}

//Função para fechar o modal de cadastro
async function fecharModalAdd() {
    const modalAdd = document.getElementById("add");

    modalAdd.close();
}

listEntrys();