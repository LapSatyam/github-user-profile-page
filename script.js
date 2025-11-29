async function github() {
    try {
        const response = await fetch("https://api.github.com/users");
        if (!response.ok) {
            throw new Error('Data is not present.');
        }
        const parent = document.getElementById('first');

        const data = await response.json();

        for (const user of data) {
            const container = document.createElement('div');
            const profile_photo = document.createElement('img');
            const anchor = document.createElement('a');

            container.classList.add('container');

            profile_photo.src = user.avatar_url;
            anchor.href = `${user.html_url}`;
            anchor.textContent = 'Visit Profile';
            anchor.target = '_blank';

            const username = document.createElement('span').textContent = `${user.login}`; 
            container.append(profile_photo, username, anchor);

            parent.append(container);

        }
    }
    catch (error) {
        console.error(error);
    };
};

github();