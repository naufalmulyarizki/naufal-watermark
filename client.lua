AddEventHandler('onClientMapStart', function()
    TriggerEvent('logo:display', true)
end)

RegisterNetEvent('logo:display')
AddEventHandler('logo:display', function(value)
    SendNUIMessage(
    {
        type = "logo",
        display = value
    })
end)

RegisterNetEvent('txAdmin:events:announcement', function()
    TriggerEvent('logo:display', false)

    Wait(1000)

    TriggerEvent('logo:display', true)
end)

RegisterNetEvent('txAdmin:events:playerDirectMessage', function()
    TriggerEvent('logo:display', false)

    Wait(1000)

    TriggerEvent('logo:display', true)
end)

RegisterNetEvent('txAdmin:events:playerWarned', function()
    TriggerEvent('logo:display', false)

    Wait(1000)

    TriggerEvent('logo:display', true)
end)