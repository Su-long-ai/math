# Adversarial verifier — two native B09 principal tests can coexist generically on one 12-root modular K4

**Status:** exact finite-field countermodel to any shortcut claiming that two opposite native B09 principal conditions, together with a consistent (K_4) score gradient and twelve distinct root residues, automatically force a side-(lambda) collision or a lower-dimensional degeneracy.

This does **not** claim an integer hollow (C_4) counterexample. It proves that any successful double-principal intersection theorem must use additional physical information beyond the native modular B09 equations and root distinctness — for example the full-original holes, the D-free curved labels, or characteristic-zero carrier data.

---

## 1. Field and cubic

Work over
[
mathbf F_{17}
]
with
[
P(x)=x^3.
]

Use the matching-(0) connector roots
[
oxed{
(a_0,a_1,a_2,a_3)=(12,0,5,3).
}
	ag{1}
]

The two matching-(0) physical edges are
[
e_{01}=(12,0),
qquad
e_{23}=(5,3).
]

Their exact modular score differences are
[
d_{01}=P(0)-P(12)=6,
]
[
d_{23}=P(3)-P(5)=4
qquad(mod17).
	ag{2}
]

Set vertex potentials
[
v_0=0,qquad
v_1=6,qquad
v_2=7,qquad
v_3=11.
	ag{3}
]

---

## 2. The remaining four physical edge pairs

Take
[
oxed{
e_{02}=(15,16),
quad
e_{13}=(4,1),
quad
e_{03}=(10,2),
quad
e_{12}=(8,7).
}
	ag{4}
]

Direct cubic differences give
[
P(16)-P(15)=7=v_2-v_0,
]
[
P(1)-P(4)=5=v_3-v_1,
]
[
P(2)-P(10)=11=v_3-v_0,
]
[
P(7)-P(8)=1=v_2-v_1.
	ag{5}
]

So all six physical edge scores form one genuine modular (K_4) gradient:
[
oxed{
d_{ij}=v_j-v_i.
}
	ag{6}
]

The twelve residues occurring in
[
e_{01},e_{23},e_{02},e_{13},e_{03},e_{12}
]
are
[
12,0,5,3,15,16,4,1,10,2,8,7,
]
hence are pairwise distinct in (mathbf F_{17}).

---

## 3. First native opposite-pair B09 test

The matching-(0) connector chords are
[
c_{02}=(a_0,a_2)=(12,5),
]
[
c_{13}=(a_1,a_3)=(0,3).
]

Use the native transitions
[
c_{02}	o e_{02},
qquad
c_{13}	o e_{13}.
]

With the repository's literal B09 implementation
[
mathcal H(a,b;a',b')
=
rac{
	heta(a,b)	heta(b',a')
}{
	heta(a,a')	heta(b',b)
},
]
direct evaluation gives
[
	heta(c_{02},e_{02})=15,
]
[
	heta(e_{13},c_{13})=13,
]
[
	heta(c_{02},c_{13})=14,
]
[
	heta(e_{13},e_{02})=3.
]

Therefore
[
oxed{
mathcal H_{02|13}=1
pmod{17}.
}
	ag{7}
]

All four B09 factors are nonzero.

---

## 4. Second native opposite-pair B09 test

Now use
[
c_{03}=(a_0,a_3)=(12,3),
]
[
c_{12}=(a_1,a_2)=(0,5),
]
with target edges
[
e_{03}=(10,2),
qquad
e_{12}=(8,7).
]

Direct evaluation gives
[
	heta(c_{03},e_{03})=12,
]
[
	heta(e_{12},c_{12})=10,
]
[
	heta(c_{03},c_{12})=2,
]
[
	heta(e_{12},e_{03})=9.
]

Hence
[
oxed{
mathcal H_{03|12}=1
pmod{17}.
}
	ag{8}
]

Again every displayed B09 factor is nonzero.

Thus the two opposite native principal tests hold simultaneously.

---

## 5. Every native side-lambda difference is nonzero

For
[
lambda(c)=Q(c)/j(c),
qquad
Q(x,y)=x^2+xy+y^2,
qquad
j=x-y,
]
the first test has
[
igl(
lambda(c_{02}),
lambda(e_{02}),
lambda(c_{13}),
lambda(e_{13})
igr)
=
oxed{(6,10,14,7)}.
	ag{9}
]

The four cross-ratio side differences are
[
10-6=4,
]
[
7-14=-7,
]
[
14-6=8,
]
[
7-10=-3,
]
all nonzero modulo (17).

For the second test,
[
igl(
lambda(c_{03}),
lambda(e_{03}),
lambda(c_{12}),
lambda(e_{12})
igr)
=
oxed{(4,7,12,16)}.
	ag{10}
]

Its four side differences are
[
3, 4, 8, 9,
]
again all nonzero.

So the direct bounded-degree side-collision terminal is completely absent.

---

## 6. What this refutes

The fixture shows that the following implication is false over one good field:
[
oxed{
egin{array}{c}
	ext{twelve distinct root residues}\
+	ext{ one consistent }K_4	ext{ score gradient}\
+mathcal H_{02|13}=1\
+mathcal H_{03|12}=1
end{array}
Longrightarrow
	ext{native side-}lambda	ext{ collision / trivial degeneracy}.
}
]

Two principal equations are not automatically independent codimension conditions on the native modular geometry.

In particular, one may not close the double-principal C4 branch merely by saying that two rank-one B09 correspondences should generically intersect in codimension two.

---

## 7. What the fixture does not model

This is deliberately a finite-field physical-residue countermodel.

It does not impose:

- an integer lift with polynomial-height exact scores;
- the full positive/reflected block-pool hollow condition;
- the two D-free curved-layer labels;
- full-original missing-corner holes;
- the bank-first exact hard scalar provenance.

Therefore a characteristic-zero / hollow / curved intersection theorem may still eliminate this branch.

The countermodel identifies exactly what such a theorem must use.

---

## 8. Correct successor

The double-principal residual must be intersected with at least one genuinely extra physical coordinate, for example:

1. the D-free exact code
   [
   (t,ell,ell^+);
   ]
2. the full-original hollow/missing-corner conditions;
3. an independent characteristic-zero resultant or cross-prime exactification;
4. the symmetric (mu)-kernel relation together with one exact curved defect.

A theorem using only native modular B09 principal equations, root distinctness and the (K_4) score gradient cannot succeed universally.

---

## 9. Regression

`experiments/adversarial_verifier_double_principal_mod17.py` checks all score-gradient identities, root distinctness, B09 cleanliness, both principal holonomies and all eight required side-(lambda) noncollisions exactly in (mathbf F_{17}).
