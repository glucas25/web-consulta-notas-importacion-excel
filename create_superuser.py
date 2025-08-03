from django.contrib.auth import get_user_model

User = get_user_model()

if not User.objects.filter(username='gabriel').exists():
    User.objects.create_superuser('gabriel', 'sistemadocentes.jlm@gmail.com', 'admin')
    print('Superuser created.')
else:
    print('Superuser already exists.')
