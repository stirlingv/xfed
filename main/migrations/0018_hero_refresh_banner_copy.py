# Re-applies the homepage banner copy from main.seed_content for the hero
# redesign: the headline now leads with the benefit and "8(a)" moves to the
# eyebrow line, where it reads as a program name instead of a typo. Like 0017,
# a code change to seed_content alone would not reach production, because the
# earlier content migrations have already run there. It also makes the second
# and third banner paragraphs optional, since the new hero leaves one empty.
from django.db import migrations, models

from main import seed_content


def apply_hero_banner(apps, schema_editor):
    Banner = apps.get_model('main', 'Banner')
    banner = Banner.objects.order_by('pk').first()
    if banner:
        for field, value in seed_content.PIVOT_BANNER.items():
            setattr(banner, field, value)
        banner.save()
    else:
        Banner.objects.create(**seed_content.PIVOT_BANNER)


def noop(apps, schema_editor):
    # Content-only migration; reverting code does not need to restore old copy.
    pass


class Migration(migrations.Migration):

    dependencies = [
        ("main", "0017_shorten_banner_copy"),
    ]

    operations = [
        migrations.AlterField(
            model_name="banner",
            name="description2",
            field=models.TextField(
                blank=True,
                default="Whether you are an individual or business or both, America's largest network of former IRS tax professionals can provide the services you need.",
                help_text="Optional. A second, smaller paragraph under the lead paragraph",
                verbose_name="Second Description Paragraph",
            ),
        ),
        migrations.AlterField(
            model_name="banner",
            name="description3",
            field=models.TextField(
                blank=True,
                default="For specific information about how we can help you, please <a href='/intake/client-consultation/'>request a consultation</a> and one of our experts will contact you within 24 hours.",
                help_text="Optional. A short note under the buttons. You can include HTML links like <a href='#'>link text</a>",
                verbose_name="Third Description Paragraph",
            ),
        ),
        migrations.RunPython(apply_hero_banner, noop),
    ]
