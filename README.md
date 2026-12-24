# To-Do List App

Git болон GitHub-ийн ажиллагааг туршиж, танилцуулах зорилгоор 5 хүний баг хамтран бүтээсэн энгийн To-Do List веб аппликейшн.

Багийн гишүүд тус бүр өөр өөр функц дээр ажиллаж, тусдаа branch үүсгэн хөгжүүлж, Pull Request (PR) ашиглан өөрчлөлтүүдээ `main` branch руу нэгтгэсэн.

## Features

- **Task нэмэх:** Шинэ task нэмэх боломжтой. Хоосон task нэмэхийг хориглоно.
- **Task устгах:** Хэрэггүй болсон task-ийг устгах.
- **Task дууссан төлөвт оруулах:** Checkbox ашиглан task-ийг Done төлөвт оруулах.
- **Дууссан task тэмдэглэх:** Дууссан task-ийг зураасаар тэмдэглэх.
- **Task Counter:** Хийж дуусаагүй task-ийн тоог харуулах.
- **Local Storage:** Task-уудыг browser-ийн localStorage-д хадгалж, хуудсыг дахин нээхэд өмнөх мэдээллийг сэргээх.
- **Filters:** All / Active / Done гэсэн сонголтоор task-уудыг ангилах.
- **Clear Done:** Дууссан бүх task-ийг нэг дор устгах.
- **Edit Tasks:** Task дээр хоёр удаа дарахад засварлах боломжтой. Enter дарж хадгалах, Esc дарж өөрчлөлтийг цуцлах боломжтой.

## How to Run

1. GitHub repository-г татаж авах эсвэл clone хийх.
2. Төслийн хавтас руу орох.
3. `index.html` файлыг дурын веб browser дээр нээх.

Нэмэлт програм суулгах шаардлагагүй.

## Project Structure

| File | Description |
|---|---|
| `index.html` | Веб хуудасны үндсэн бүтэц |
| `style.css` | Веб хуудасны загвар, дизайн |
| `app.js` | To-Do List-ийн үндсэн логик болон функцүүд |

## Team Contributions

| Person | GitHub Username | Contribution |
|---|---|---|
| Person 1 | `Nandin/lveyuzu` | Project setup, README, Add Tasks |
| Person 2 | `Maral-Erdene/maralmaralaa069-a11y` | Delete Tasks |
| Person 3 | `Yesuge/Yesunguruu` | Complete Tasks, strikethrough, task counter |
| Person 4 | `Onon/onon09` | Save and load tasks using localStorage |
| Person 5 | `Erdenebileg/blgft4772` | Edit Tasks, filters, Clear Done, styling |

## Git Workflow

Бид төслийг хөгжүүлэхдээ дараах Git workflow-ийг ашигласан.

### 1. Create a Branch

```bash
git checkout -b feature/<name>
```

Функц бүрийг тусдаа branch дээр хөгжүүлэхийн тулд шинэ branch үүсгэсэн.

### 2. Commit Changes

```bash
git add .
git commit -m "message"
```

Хийсэн өөрчлөлтүүдээ Git-д бүртгэж, commit үүсгэсэн.

### 3. Push to GitHub

```bash
git push -u origin feature/<name>
```

Үүсгэсэн branch болон өөрчлөлтүүдээ GitHub repository руу илгээсэн.

### 4. Create a Pull Request

GitHub дээр Pull Request (PR) нээж, өөрийн branch дээр хийсэн өөрчлөлтүүдийг `main` branch руу нэгтгэх хүсэлт гаргасан.

### 5. Merge

Pull Request-ийг merge хийж, тухайн функц болон өөрчлөлтүүдийг үндсэн `main` branch руу нэгтгэсэн.

## Technologies Used

- HTML
- CSS
- JavaScript
- Git
- GitHub

---

