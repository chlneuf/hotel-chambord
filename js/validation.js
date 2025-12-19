
/* 📘 Guide d'utilisation :
 * 
 * 1️⃣ Pour activer ce script, vous devez ajouter une balise <script> dans vos pages HTML
 *     qui pointe vers ce fichier JavaScript.
 * 
 * 2️⃣ Les champs du formulaire (input, select, textarea) doivent utiliser
 *     les contraintes de validation HTML5.
 *     🔗 Documentation :
 *     https://developer.mozilla.org/fr/docs/Web/HTML/Guides/Constraint_validation
 * 
 * 3️⃣ Sur les balises <form>, vous devez ajouter la classe "validation"
 *     ainsi que l'attribut "novalidate".
 *     ✏️ Exemple :
 * 
 *     <form
 *         id="..."
 *         method="post"
 *         action="..."
 *         class="mx-auto validation"
 *         novalidate>
 * 
 *     ⚠️ L'attribut "novalidate" permet de désactiver la validation HTML par défaut.
 *     Il doit être utilisé uniquement si vous utilisez ce script.
 * 
 * 4️⃣ Chaque champ du formulaire doit obligatoirement posséder un attribut "id",
 *     car celui-ci est utilisé pour l'affichage des messages d'erreur.
 * 
 * Fin du Guide 
 */""


// 🔍 Sélection de tous les formulaires possédant la classe "validation"
let forms = document.querySelectorAll("form.validation");

// 🔁 Boucle sur chaque formulaire concerné
for (let form of forms) {

    // =============================
    // 📤 Gestion de la validation lors de l'envoi du formulaire
    // =============================
    form.addEventListener("submit", function (event) {
        console.log(event);

        // 🧾 Sélection de tous les champs du formulaire
        for (const input of event.target.querySelectorAll("form input,form select,form textarea")) {

            // ❌ Vérifie si le champ est invalide selon les contraintes HTML5
            if (!input.checkValidity()) {

                // ⛔ Bloque l'envoi du formulaire
                event.preventDefault();

                // 📨 Vérifie si un message d'erreur existe déjà
                if (!document.querySelector("#msg" + input.id)) {

                    // 🎨 Ajout des classes Bootstrap pour l'affichage de l'erreur
                    input.classList.remove("is-valid");
                    input.classList.add("is-invalid");

                    // 🏗️ Création de la div contenant le message d'erreur
                    let msg = document.createElement("div");
                    msg.id = `msg${input.id}`;
                    msg.classList.add('text-danger');
                    msg.innerText = input.validationMessage;

                    // 📌 Insertion du message avant le champ
                    input.parentElement.insertBefore(msg, input);

                } else {
                    // 🔄 Mise à jour du message d'erreur existant
                    document.querySelector("#msg" + input.id).innerText = input.validationMessage;
                }
            } 
            else {
                // ✅ Si le champ devient valide et qu'un message existe
                if (document.querySelector("#msg" + input.id)) {

                    // 🧹 Suppression de la div du message d'erreur
                    input.parentElement.removeChild(document.querySelector("#msg" + input.id));
                }

                // 🎯 Mise à jour des classes de validation
                input.classList.remove("is-invalid");
                input.classList.add("is-valid");
            }

        }
    });

    // =============================
    // ⌨️ Gestion de la validation en temps réel lors de la modification des champs
    // =============================
    for (const input of document.querySelectorAll("form input,form select,form textarea")) {

        input.addEventListener('input', function () {

            // ❌ Vérifie si le champ est invalide
            if (!input.checkValidity()) {

                input.classList.remove("is-valid");
                input.classList.add("is-invalid");

                // ➕ Création du message d'erreur s'il n'existe pas encore
                if (!document.querySelector("#msg" + input.id)) {

                    let msg = document.createElement("div");
                    msg.id = `msg${input.id}`;
                    msg.classList.add('text-danger');
                    msg.innerText = input.validationMessage;

                    input.parentElement.insertBefore(msg, input);

                } else {
                    // 🔄 Mise à jour du message d'erreur existant
                    document.querySelector("#msg" + input.id).innerText = input.validationMessage;
                }
            } 
            else {
                // ✅ Suppression du message si le champ devient valide
                if (document.querySelector("#msg" + input.id)) {
                    input.parentElement.removeChild(document.querySelector("#msg" + input.id));
                }

                input.classList.remove("is-invalid");
                input.classList.add("is-valid");
            }
        });
    }
}
