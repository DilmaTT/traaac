import { useStorage } from '@/hooks/useStorage';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';

const SettingsPage = () => {
  const { settings, updateSettings } = useStorage();

  return (
    <div className="container mx-auto max-w-2xl py-8 px-4">
      <div className="space-y-8">
        <div className="p-6 border rounded-lg bg-card text-card-foreground">
          <h2 className="text-xl font-semibold mb-4">Вид главного экрана</h2>
          <RadioGroup
            value={settings.view}
            onValueChange={(value) => updateSettings({ view: value as 'list' | 'calendar' })}
            className="space-y-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="list" id="view-list" />
              <Label htmlFor="view-list">Список</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="calendar" id="view-calendar" />
              <Label htmlFor="view-calendar">Календарь</Label>
            </div>
          </RadioGroup>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Настройки вида 'Список'</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Настройки для вида "Список" будут добавлены здесь */}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Настройки вида 'Календарь'</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Настройки для вида "Календарь" будут добавлены здесь */}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Настройки сессии</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="enable-splitting">Включить разделение</Label>
                <Switch
                  id="enable-splitting"
                  checked={settings.enableSplitting}
                  onCheckedChange={(checked) => updateSettings({ enableSplitting: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="show-notes">Показывать поле 'Заметки'</Label>
                <Switch
                  id="show-notes"
                  checked={settings.showNotes}
                  onCheckedChange={(checked) => updateSettings({ showNotes: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="show-hands">Показывать поле 'Количество рук'</Label>
                <Switch
                  id="show-hands"
                  checked={settings.showHands}
                  onCheckedChange={(checked) => updateSettings({ showHands: checked })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Планирование</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="monthly-hours">Часов в месяц</Label>
                <Input
                  type="number"
                  id="monthly-hours"
                  placeholder="100"
                  value={settings.monthlyHours || ''}
                  onChange={(e) => updateSettings({ monthlyHours: e.target.value ? Number(e.target.value) : 0 })}
                />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="monthly-hands">Рук в месяц</Label>
                <Input
                  type="number"
                  id="monthly-hands"
                  placeholder="25000"
                  value={settings.monthlyHands || ''}
                  onChange={(e) => updateSettings({ monthlyHands: e.target.value ? Number(e.target.value) : 0 })}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;
