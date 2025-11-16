import PokemonOptions from "@/components/PokemonOptions.vue";
import { shallowMount } from "@vue/test-utils";
import { pokemons } from "../mocks/pokemons.mock";

describe("PokemonOptions component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(PokemonOptions, {
      props: {
        pokemons: pokemons,
      },
    });
  });

  test("debe de hacer match con el snapshot", () => {
    // console.log(wrapper.html());
    // toMatchInlineSnapshot es una variante del snapShot y ese template se crea solo(automaticamente)
    expect(wrapper.html()).toMatchInlineSnapshot(`
      <div class="options-container">
        <ul>
          <li>bulbasaur</li>
          <li>ivysaur</li>
          <li>venusaur</li>
          <li>charmander</li>
        </ul>
      </div>
    `);
  });

  test("debe de mostart las 4 opciones correctamente", () => {
    const liTags = wrapper.findAll("li");
    //que existen 4 li
    expect(liTags.length).toBe(4);
    //cada li debe de tener su nombre del pokemon
    expect(liTags[0].text()).toBe("bulbasaur");
    expect(liTags[1].text()).toBe("ivysaur");
    expect(liTags[2].text()).toBe("venusaur");
    expect(liTags[3].text()).toBe("charmander");
  });

  test('debe de emitir "selection" con sus respectivos valores parámetros al hacer click', () => {
    const [li1, li2, li3, li4] = wrapper.findAll("li");

    li1.trigger("click");
    li2.trigger("click");
    li3.trigger("click");
    li4.trigger("click");

    console.log(wrapper.emitted("selection"));
    expect(wrapper.emitted("selection").length).toBe(4);
    expect(wrapper.emitted("selection")[0]).toStrictEqual([5]);
    expect(wrapper.emitted("selection")[1]).toStrictEqual([10]);
    expect(wrapper.emitted("selection")[2]).toStrictEqual([15]);
    expect(wrapper.emitted("selection")[3]).toStrictEqual([20]);
  });
});
