import Post from "../models/Post.js";

// Criar novo post
// postController.js

// Não é necessário importar 'User' explicitamente aqui, já que o populate vai buscar as informações.

// Criar novo post
export const createPost = async (req, res) => {
  const { title, body } = req.body;

  try {
    // 1. Cria a postagem com o ID do autor.
    // Neste ponto, 'post.author' será apenas o ObjectId do usuário.
    let post = await Post.create({
      title,
      body,
      author: req.userId, // req.userId é o ID do usuário autenticado vindo do middleware
    });

    // 2. Popula o campo 'author' para incluir 'name' e 'email' do modelo 'User'.
    // Isso transforma o 'author' de um ID em um objeto com os dados do usuário.
    post = await post.populate("author", "name email");

    // 3. Envia a postagem populada como resposta.
    res.status(201).json(post);
  } catch (err) {
    console.error("Erro ao criar post:", err); // Bom para depurar erros no console do servidor
    res.status(500).json({ message: "Erro ao criar post" });
  }
};

// ... (o restante do seu código em postController.js permanece o mesmo)

// Listar todos os posts
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "name email");
    console.log(posts);
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Erro ao listar posts" });
  }
};

// Atualizar post
export const updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, body } = req.body;

  try {
    const post = await Post.findById(id);

    if (!post) return res.status(404).json({ message: "Post não encontrado" });

    if (post.author.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "Sem permissão para editar este post" });
    }

    post.title = title;
    post.body = body;
    await post.save();

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Erro ao atualizar post" });
  }
};

// Deletar post
export const deletePost = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await Post.findById(id);

    if (!post) return res.status(404).json({ message: "Post não encontrado" });

    if (post.author.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "Sem permissão para deletar este post" });
    }

    await post.remove();
    res.json({ message: "Post deletado com sucesso" });
  } catch (err) {
    res.status(500).json({ message: "Erro ao deletar post" });
  }
};
