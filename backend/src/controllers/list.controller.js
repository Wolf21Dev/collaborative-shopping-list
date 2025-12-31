const prisma = require("../prisma/client");

class ListController {
  static async create(req, res) {
    try {
      const { name } = req.body;
      const userId = req.userId;

      if (!name) {
        return res.status(400).json({ error: "Nome da lista é obrigatório" });
      }

      const list = await prisma.shoppingList.create({
        data: {
          name,
          ownerId: userId,
          users: {
            create: {
              userId
            }
          }
        }
      });

      return res.status(201).json(list);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar lista" });
    }
  }

  static async findAll(req, res) {
    try {
      const userId = req.userId;

      const lists = await prisma.shoppingList.findMany({
        where: {
          users: {
            some: {
              userId
            }
          }
        },
        include: {
          items: true
        }
      });

      return res.json(lists);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar listas" });
    }
  }

  static async share(req, res) {
  try {
    const { listId } = req.params;
    const { email } = req.body;
    const userId = req.userId;

    if (!email) {
      return res.status(400).json({ error: "Email é obrigatório" });
    }

    // Buscar usuário dono/participante
    const list = await prisma.shoppingList.findFirst({
      where: {
        id: Number(listId),
        users: {
          some: { userId }
        }
      }
    });

    if (!list) {
      return res.status(403).json({ error: "Acesso negado à lista" });
    }

    // Buscar usuário pelo email
    const userToShare = await prisma.user.findUnique({
      where: { email }
    });

    if (!userToShare) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    // Verificar se já está compartilhada
    const alreadyShared = await prisma.userList.findUnique({
      where: {
        userId_listId: {
          userId: userToShare.id,
          listId: Number(listId)
        }
      }
    });

    if (alreadyShared) {
      return res.status(400).json({ error: "Lista já compartilhada com este usuário" });
    }

    // Criar relação N:N
    await prisma.userList.create({
      data: {
        userId: userToShare.id,
        listId: Number(listId)
      }
    });

    return res.json({ message: "Lista compartilhada com sucesso" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao compartilhar lista" });
  }
}

}

module.exports = ListController;
