# A04 checkpoint: the second-eliminant bad branch is only equal outer sums

**PROVED.**

For three distinct outer pair vertices (U_i=(x_i,w_i)), put
[
s_i=x_i+w_i,qquad p_i=x_iw_i.
]
In inner symmetric coordinates (S=y+z,V=yz), the two row-resultant
differences (D_{01},D_{02}) are affine-linear in (V).

Their Jacobian (J) satisfies
[
[S^2]J=2Delta,qquad
[V]J=2Delta+(s_0-s_1)(s_0-s_2)(s_1-s_2),
]
where
[
Delta=det
egin{pmatrix}
1&s_0&p_0\
1&s_1&p_1\
1&s_2&p_2
end{pmatrix}.
]

Hence (Jequiv0) forces two pair sums equal.  Because equal sum and equal
product would mean the same unordered pair, distinct pair vertices then
force **all three** sums equal:
[
Jequiv0Longrightarrow s_0=s_1=s_2.
]

The bad branch from the second eliminant,
[
mathcal K(D_{01}(Y,Z),D_{02}(Y,Z))equiv0,
]
implies algebraic dependence and therefore (Jequiv0).  So it is contained
in the common-ordinary-sum branch.

But
[
#{(U_0,U_1,U_2):s_0=s_1=s_2}
=
sum_s r_{A+A}(s)^3
le n^4.
]
This is negligible against the (n^{6-o(1)}) rich outer triples forced by
the marked root-pair graph.

Therefore on almost every rich triple, after only (O(n)) zero-tag inner
pairs are removed, there remain (n^{2-o(1)}) actual neighbors with
[
0
emathcal K(D_{01},D_{02}),qquad
pmidmathcal K(D_{01},D_{02}),
]
where (pasymp n^{2-o(1)}) is the genuine first prime.

**Impact.**  The root-free first-prime-to-two-resultant polynomial modulus
transfer now has no unresolved generic algebraic-degeneracy branch.

Proof:
[notes/a04-outer-degeneracy-jacobian-classification.md](../notes/a04-outer-degeneracy-jacobian-classification.md)

Exact symbolic audit:
[experiments/a04_outer_degeneracy_jacobian.py](../experiments/a04_outer_degeneracy_jacobian.py)
