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
}

module.exports = ListController;
