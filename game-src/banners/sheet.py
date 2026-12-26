from PIL import Image
n='hue-sort merge-orbit orb-pop hoop-rush classic-solitaire night-highway daily-grid neon-breaker sky-stack tiny-defense spot-kick mine-field dusk-pass quartet-clash frostline rooftop-rush dune-climber starfall-survivors beat-jumper mivoxera ruinwatch'.split()
im=Image.new('RGB',(640*3,360*7))
for i,x in enumerate(n):im.paste(Image.open(f'/home/claude/ban/out/{x}.png').convert('RGB').resize((640,360)),((i%3)*640,(i//3)*360))
im.save('/tmp/oo.jpg',quality=88)
