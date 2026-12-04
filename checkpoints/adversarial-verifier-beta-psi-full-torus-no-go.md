# Adversarial verifier — native same-score β and repaired-divisor Ψ fill the full two-dimensional torus

**Status:** exhaustive finite-field no-go for a purely modular mixed-((eta,Psi)) energy shortcut.

The repaired-divisor coordinate
[
Psi(E)=widetilde C(E)-C(E)
]
is an exact characteristic-zero near-injective coordinate on fixed integer (D).  The block offset
[
eta(E)=P(a_0)-P(x_0)
]
is likewise near-injective on the actual integer transition set.

However, modulo one native prime on the same-score chart (pmid D), these two coordinates are algebraically independent in the strongest possible combinatorial sense: over (mathbf F_{17}) for (P(x)=x^3), every nonzero pair
[
(eta,Psi)in(mathbf F_{17}^	imes)^2
]
is realized by a clean four-distinct same-score transition with unequal gap.

Thus no one-prime theorem can treat ((eta,Psi)) as lying on a curve or on a small product menu.

---

## 1. Transition space

Work over
[
mathbf F_{17},qquad P(x)=x^3.
]

Let
[
E=((a_0,a_1),(x_0,x_1))
]
range over all ordered transitions such that

- (a_0,a_1,x_0,x_1) are pairwise distinct;
- the two chord scores are equal and nonzero:
  [
  P(x_1)-P(x_0)=P(a_1)-P(a_0)
e0;
  ]
- the ordinary-gap defect
  [
  A=(x_0-x_1)-(a_0-a_1)
  ]
  is nonzero.

This is exactly the native same-score transition chart underlying a prime dividing the physical exact increment.

Define
[
eta(E)=P(a_0)-P(x_0).
	ag{1}
]

With
[
L(u,v)=(u-v)(u+v)^2,
]
put
[
C(E)=L(x_0,x_1)-L(a_0,a_1),
]
[
widetilde C(E)=L(a_1,x_1)-L(a_0,x_0),
]
and
[
Psi(E)=widetilde C(E)-C(E).
	ag{2}
]

Retain only the live lane
[
Psi(E)
e0.
]

---

## 2. Exhaustive support

There are
[
3584
]
clean transitions satisfying the above conditions.

Their ((eta,Psi))-support has exactly
[
oxed{256=16^2}
]
distinct values.

More precisely,
[
oxed{
{(eta(E),Psi(E))}
=
(mathbf F_{17}^{	imes})^2.
}
	ag{3}
]

Every nonzero (eta) occurs with every nonzero (Psi).

The multiplicity of a single label pair lies between
[
oxed{8quad	ext{and}quad20.}
	ag{4}
]

So this is not merely a dominant tangent map: the complete finite-field support is the full two-dimensional torus.

---

## 3. Consequence for the repaired-divisor program

The positive integer theorem
[
(D,Psi)Longrightarrow M^{o(1)}
	ext{ physical transitions}
]
remains correct and valuable.

But the following modular shortcuts are false:

[
oxed{
pmid D
Longrightarrow
(eta,Psi)	ext{ lies on a bounded-degree curve},
}
]
or
[
oxed{
	ext{broad }eta	ext{ support}
Longrightarrow
	ext{compressed }Psi	ext{ menu modulo }p.
}
]

At one native prime, (eta) and (Psi) can vary completely independently.

---

## 4. Additive-energy implication

Because the support is the full product
[
(mathbf F_p^	imes)^2
]
in this model, neither coordinate supplies a generic modular proper-color gain against additive energy in the other.

In particular, a large difference graph
[
eta(F)-eta(E)=t
]
can coexist with all possible repaired-divisor values and differences.

Therefore any useful mixed-energy theorem must exploit genuinely additional data:

- exact integer divisor fibres, not merely their residues;
- the sparse physical root set (A);
- full-support holes;
- rooted-book/hard-level restrictions;
- simultaneous B09 principal relations;
- or a second independent prime / characteristic-zero selector.

---

## 5. Relation to the genuine hollow rank no-go

The (p=41) genuine hollow regression shows that (Psi)-pairs and (Xi)-differences retain tangent rank on a double-principal hollow locus.

The present exhaustive F17 result is stronger in a complementary direction:

> before the sparse/hollow restrictions are imposed, the native same-score transition space already realizes the entire ((eta,Psi)) plane.

So another one-prime marginal or mixed-rank calculation cannot create the missing saving.

---

## 6. Regression

`experiments/adversarial_verifier_beta_psi_full_torus_f17.py` exhaustively verifies (3)--(4).

**Verifier verdict:** the next C4 theorem must be sparse/characteristic-zero or genuinely multi-transition; there is no hidden one-prime ((eta,Psi)) curve.
