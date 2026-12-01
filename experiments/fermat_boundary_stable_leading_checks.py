"""Explicit arithmetic of the Fermat small-degree boundary selector."""
from fractions import Fraction


def j_from_ax3_cube(a3, b):
    return Fraction(1728 * 4 * a3, 4 * a3 + 27 * b**2)


def test_velu():
    # A=0, B=1, with all nonzero subgroup points included in the sums.
    for x3, multiplicity, expected in [(-1, 1, 54000), (0, 2, 0), (-4, 2, -12288000)]:
        a_cube = (-15 * multiplicity) ** 3 * x3**2
        b_new = 1 - 7 * multiplicity * (5 * x3 + 2)
        assert j_from_ax3_cube(a_cube, b_new) == expected
        discriminant_part = abs(4 * a_cube + 27 * b_new**2)
        for p in [2, 3]:
            while discriminant_part % p == 0:
                discriminant_part //= p
        assert discriminant_part == 1


def test_subtree_sum():
    # Four-vertex tree: b--a--c and b--d. Fibre intersections
    # are graph Laplacian with off-diagonal entries +1.
    nodes = ["b", "a", "c", "d"]
    edges = [("b", "a"), ("a", "c"), ("b", "d")]
    def vert_deg(node, a):
        return sum(
            a[u if v == node else v] - a[node]
            for u, v in edges
            if node in (u, v)
        )
    for branch, entry in [(["a", "c"], "a"), (["d"], "d")]:
        for a0 in range(6):
            for c0 in range(6):
                for d0 in range(6):
                    a = dict(b=0, a=a0, c=c0, d=d0)
                    for mark in nodes:
                        degrees = {v: 9 * (v == mark) + vert_deg(v, a) for v in nodes}
                        assert sum(degrees[i] for i in branch) == 9 * (mark in branch) - a[entry]
                        if all(v >= 0 for v in degrees.values()):
                            assert min(a["a"], a["d"]) == 0


if __name__ == "__main__":
    test_velu()
    test_subtree_sum()
    print("PASS: exact Fermat quotient invariants and subtree boundary sign")
