const prisma = require("../prisma/client");

class ItemController {
  static async create(req, res) {
    try {
      const { name, quantity } = req.body;
      const { listId } = req.params;

      if (!name) {
        return res.status(400).json({ error: "Nome do item é obrigatório" });
      }

      const item = await prisma.item.create({
        data: {
          name,
          quantity: quantity || 1,
          listId: Number(listId)
        }
      });

      return res.status(201).json(item);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao criar item" });
    }
  }

  static async findAll(req, res) {
    try {
      const { listId } = req.params;

      const items = await prisma.item.findMany({
        where: {
          listId: Number(listId)
        }
      });

      return res.json(items);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar itens" });
    }
  }

  static async togglePurchased(req, res) {
    try {
      const { itemId } = req.params;

      const item = await prisma.item.findUnique({
        where: { id: Number(itemId) }
      });

      if (!item) {
        return res.status(404).json({ error: "Item não encontrado" });
      }

      const updatedItem = await prisma.item.update({
        where: { id: Number(itemId) },
        data: {
          purchased: !item.purchased
        }
      });

      return res.json(updatedItem);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar item" });
    }
  }

  static async remove(req, res) {
    try {
      const { itemId } = req.params;

      await prisma.item.delete({
        where: { id: Number(itemId) }
      });

      return res.status(204).send();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao remover item" });
    }
  }
}

module.exports = ItemController;
