async function getFact(query)
{
	let link = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"

	let apiKey = "AIzaSyBFZSgrGvcEVqBXMSGW2l3n5LV114OQqgE"
	let response = await fetch(link,{
		"method":"post",
		"headers":{
			"x-goog-api-key":apiKey,
			"Content-type":"application/json"
		},
		"body":JSON.stringify({
			contents:[{
				parts:[{text:"what's the distance from earth to jupiter?"}]
			},
		],
		})
	})
	let data = await response.json()
	if (data){

		let text = data.candidates[0].content.parts[0].text
	console.log(text)

	}
	}

getFact("")