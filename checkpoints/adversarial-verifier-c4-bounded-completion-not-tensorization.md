# Adversarial verifier — bounded joint completion does not imply scalar/Ceva tensorization

**Audited main:** the new C4 physical switch-triangle completion theorem.

**Status:** the (O_P(1)) seed-to-full-state Schur norm is correct. It removes completion multiplicity as an obstruction. It does **not** imply that the true double-centered physical operator is a compression of
[
P^circotimesmathsf A_{m Ceva}^circ.
]

The remaining “tensor-axis compatibility” is a genuine algebraic/operator identity, not a technicality.

This note records an abstract countermodel and the exact sufficient intertwining statement that a valid C4 closure must prove.

---

## 1. What the completion theorem proves

Let
[
mathscr S
]
be the scalar/seed state containing the six triangle roots and
[
(r,s,t_0),
]
and let
[
mathscr F
]
be the full twelve-root state.

Main proves a deterministic map
[
pi:mathscr F	omathscr S
]
such that every full state has one seed and every seed has at most
[
C_P=O_P(1)
]
full completions.

The pullback
[
(Jf)(F)=f(pi(F))
]
therefore satisfies
[
oxed{
|J|_{2	o2}lesqrt{C_P}=O_P(1).
}
	ag{1}
]

This is correct.

---

## 2. Why (1) is not a tensor-product theorem

The desired scalar operator
[
P^circ
]
acts on the triangle-frequency / scalar axis.

The centered Ceva operator
[
mathsf A_{m Ceva}^circ
]
acts from one ordered label triple to the companion ordered label triple.

A full physical C4 state already contains **both** label triples and the scalar seed simultaneously.

Thus (J) in (1) is a map into a **joint incidence state**. It does not by itself exhibit two independent Hilbert factors
[
mathcal H_{m scalar}otimesmathcal H_{m label}
]
on which the two operators act separately.

To conclude
[
|K_{m phys}|
le
O_P(1),
|P^circ|
|mathsf A_{m Ceva}^circ|
	ag{2}
]
one needs an identity of the form
[
oxed{
K_{m phys}
=
Q,
J_{m out}
(P^circotimesmathsf A_{m Ceva}^circ)
J_{m in}^*
Q'
}
	ag{3}
]
with bounded (J_{m in},J_{m out}) and norm-one physical projections.

The mere existence of one bounded joint completion map does not imply (3).

---

## 3. Abstract fibre-one countermodel

Let
[
X=Y={1,ldots,N}
]
and let
[
A^circ
]
be any centered bipartite expander operator with
[
|A^circ|=arepsilonll1.
]

Let
[
E={(x,y):A_{m raw}(x,y)=1}
]
be its raw positive edge set.

Define the “physical full state space” to be the edge set itself:
[
mathscr F=E.
]

Let the seed space be the same set:
[
mathscr S=E,
qquad
pi=mathrm{id}.
]

Then the completion fibre is exactly one:
[
oxed{|J|=1.}
	ag{4}
]

Now place an arbitrary scalar sign/weight
[
sigma_{x,y}
]
on each **edge state**.

The physical scalar-label sum is
[
sum_{(x,y)in E}sigma_{x,y}.
	ag{5}
]

Nothing in the fibre-one statement prevents choosing
[
sigma_{x,y}
]
after reading the joint edge ((x,y)), for example to align with a singular vector or simply to keep only the positive part of a centered kernel.

Such an edge-dependent scalar mask is a Schur mask on the label operator, not a tensor factor.

The small norm
[
|A^circ|=arepsilon
]
does not control (5) unless the scalar weight factors/enters **before** the label adjacency.

So even fibre one is insufficient.

---

## 4. Centered-expander Schur masks can destroy the spectral gap

A concrete matrix diagnostic is the centered complete bipartite kernel
[
B=I-rac1N J.
]

On the orthogonal complement of constants,
[
|B|=1.
]

Normalize it by (arepsilon):
[
A^circ=arepsilon B,
qquad
|A^circ|=arepsilon.
]

A joint-state rule may retain only the diagonal entries. The resulting Schur-masked operator is
[
arepsilonleft(1-rac1Night)I,
]
still of size (arepsilon); if the physical normalization then renormalizes the retained joint states to unit mass, the effective conditional operator is identity scale.

The point is not the particular normalization. It is that **conditioning on a joint edge state is not a compression by source/target coordinate projections**.

Coordinate projections preserve operator norm. Arbitrary edge/tuple masks do not.

Thus the physical C4 placement must exhibit coordinate-level Hilbert maps, not only a bounded enumeration of completed tuples.

---

## 5. Exact sufficient intertwining condition

Let one full state (F) have scalar seed
[
sigma(F)
]
and label source/target triples
[
g(F), h(F)in PGL_2(mathbf F_p).
]

A clean sufficient theorem is the existence of bounded maps
[
J_{m in}:
mathcal H_{m phys,in}
	o
mathcal H_{m scalar}otimesell^2(G),
]
[
J_{m out}:
mathcal H_{m phys,out}
	o
mathcal H_{m scalar}otimesell^2(G)
]
such that:

1. the scalar coordinate is read **before** the label transition;
2. (P^circ) acts only on the scalar factor;
3. (mathsf A_{m Ceva}^circ) acts only on the (G)-factor;
4. the physical completion/restriction satisfies the intertwining identity (3);
5. hollow/private masks are source- or target-state projections, not masks depending jointly on both sides after adjacency.

Then
[
|K_{m phys}|
le
|J_{m out}|
|P^circ|
|mathsf A_{m Ceva}^circ|
|J_{m in}|
le
M^{o(1)}p^{-1}.
	ag{6}
]

This is the actual missing theorem.

---

## 6. Equivalent conditional-kernel formulation

Instead of an explicit tensor product, it is enough to prove a conditional factorization.

For every scalar transition state ((sigma,sigma')), let
[
K_{sigma,sigma'}(g,h)
]
be the induced physical label kernel.

A sufficient statement is
[
oxed{
K_{sigma,sigma'}
=
c_{sigma,sigma'},
mathsf A_{m Ceva}^circ
}
	ag{7}
]
up to bounded row/column diagonal unitaries and bounded orthogonal multiplicity, where the scalar coefficients form exactly the kernel of (P^circ).

More generally an operator-valued Bessel condition
[
left|
(K_{sigma,sigma'})
ight|_{mathcal H_{m scalar}	omathcal H_{m scalar}
otimesmathcal B(ell^2G)}
le
M^{o(1)}
]
with every label block bounded by (p^{-1}) also suffices.

What is not enough is only:
[
#{F:pi(F)=sigma}=O(1).
]

---

## 7. Relation to the common-base (h) copy audit

The earlier Ceva verifier found that the unweighted score-Hilbert tensor
[
mathcal A_{m Ceva}otimes I_{(h,r,s)}
]
incorrectly treated (h) as physically common to both label shores without paying a copy map.

The new triangle seed is better typed because it contains literal physical roots and ((r,s,t_0)), and its completion fibre is bounded.

But the conceptual obligation is the same:

> a coordinate being recoverable from the full tuple does not mean it is an independent tensor axis of the transition operator.

The new completion theorem pays **copy multiplicity**. The present checkpoint isolates the still-missing **intertwining**.

---

## 8. Verifier verdict

**SURVIVES**

- the six physical triangle roots;
- exact switch-frequency triangle density;
- bounded completion from seed+((r,s,t_0)) to full twelve-root state;
- diagonal passage of seed-only weights;
- norm-one full-state coordinate projections.

**NOT IMPLIED**

[
oxed{
|J|=O(1)
Longrightarrow
K_{m phys}
	ext{ is a compression of }
P^circotimesmathsf A_{m Ceva}^circ.
}
]

**LIVE**

Prove the source/target intertwining identity or an equivalent conditional label-kernel theorem.

Only after that step is the product norm (p^{-1}) automatic.
