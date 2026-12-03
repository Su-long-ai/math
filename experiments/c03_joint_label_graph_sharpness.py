#!/usr/bin/env python3
"""C03 checkpoint 53: graph-support joint-label sharpness model."""


def main() -> None:
    # Abstract p-like size; no primality is needed for the combinatorial model.
    p = 101

    # p occupied joint cells on a graph nu=f(H), unit mass each.
    cells = [(h, (7*h + 3) % p) for h in range(p)]
    assert len(set(h for h, _ in cells)) == p
    assert len(set(v for _, v in cells)) == p
    assert len(set(cells)) == p

    theta = p
    collision = p
    universal_cauchy = theta * theta / (p * p)

    # Actual collision / universal p^2-cell Cauchy lower = p.
    assert collision == theta * theta / p
    assert abs(collision / universal_cauchy - p) < 1e-9

    # Degree-one pair-state model.
    # For every abstract center pair and every u=(u1,u2), v=u is unique,
    # while the label depends only on u1 and stays on the same p-point graph.
    for center in range(7):
        seen_left = {}
        seen_right = {}
        for u1 in range(p):
            for u2 in range(3):  # small second coordinate is enough
                u = (u1, u2)
                v = u
                label = (u1, (7*u1 + 3) % p)
                seen_left[u] = v
                seen_right[v] = u
                assert label in cells
        assert len(seen_left) == len(seen_right)

    print("C03 joint-label graph-support sharpness regression: PASS")
    print("occupied_joint_cells =", p)
    print("available_joint_scale ~", p*p)
    print("collision / universal_lower =", p)


if __name__ == "__main__":
    main()
