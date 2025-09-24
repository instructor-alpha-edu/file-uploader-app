import { File } from "../models/File.js";

class FileController {
  async getAll(req, res) {
    try {
      const files = await File.find();
      if (!files.length) {
        return res.status(404).json({ message: "Список файлов пуст" });
      }

      res.json(files);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async create(req, res) {
    try {
      const { caption } = req.body;

      if (!req.file) {
        return res
          .status(400)
          .json({ message: "Вы можете загружать только изображения (.jpg, .png и т.д.)" });
      }

      const { filename, originalname, size, path } = req.file;
      const newFile = await new File({ caption, filename }).save();

      res.status(201).json({
        message: `Файл ${originalname} с размером ${size} был успешно загружен в ${path}`,
        file: newFile,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default new FileController();
