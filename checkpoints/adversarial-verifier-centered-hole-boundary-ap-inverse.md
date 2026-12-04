# Adversarial verifier — full-support holes are literal centered coordinates; small centered mass forces long APs in the cubic difference support

**Status:** proved an exact positive-to-centered inverse for one scalar translation. It does not use a signed character, a modular prime, or a synthetic root.

This addresses the normalization obstruction behind the long private-necklace branch.

Let
[
r(u)
]
be the true nonzero ordered cubic-difference multiplicity and
[
V={u:r(u)>0}.
]
Put
[
R_t=sum_u r(u)r(u-t),
qquad
R_0=sum_u r(u)^2.
]

For the translated vector
[
v_t(s)=r(s-t),
]
define the centered residual
[
oxed{
v_t^circ
=
v_t-rac{R_t}{R_0}r.
}
	ag{1}
]

Then
[
oxed{
|v_t^circ|_2^2
=
R_0-rac{R_t^2}{R_0}.
}
	ag{2}
]

---

## 1. Translation boundary sits entirely in the centered residual

Define the directed (+t) weighted boundary
[
oxed{
B_t
=
sum_{substack{uin V\u+t
otin V}}r(u)^2.
}
	ag{3}
]

For such a boundary element put
[
s=u+t.
]

Then
[
r(s)=0,
qquad
v_t(s)=r(s-t)=r(u).
]

Therefore the principal correction in (1) vanishes at (s), and
[
oxed{
v_t^circ(u+t)=r(u).
}
	ag{4}
]

Summing over the boundary,
[
oxed{
B_t
le
|v_t^circ|_2^2
=
R_0-rac{R_t^2}{R_0}.
}
	ag{5}
]

So every missing translated support point is a **pure nonprincipal coordinate** of the centered scalar vector.

No cancellation is needed.

---

## 2. Every genuine induced-necklace hole is one such boundary point

On the long private branch, an off-cycle cross mark is
[
c=t-X_i+Y_j
]
with
[
oxed{c
otin V}
	ag{6}
]
in the full original difference support.

The vertex preparation also gives
[
X_i
e Y_j,
]
so
[
u:=Y_j-X_iin V.
	ag{7}
]

But
[
c=u+t.
]

Hence
[
oxed{
uin V,qquad
u+t
otin V.
}
	ag{8}
]

Thus every actual full-support hole of the necklace literally points to one term in the boundary sum (3).

Equivalently,
[
oxed{
v_t^circ(c)
=
r(Y_j-X_i)>0.
}
	ag{9}
]

This is the direct physical bridge from induced holes to the centered scalar direction.

---

## 3. Partition the difference support into (t)-chains

Fix (t
e0).

Partition the finite set (Vsubsetmathbf Z) into maximal directed arithmetic chains
[
u, u+t, ldots, u+(ell-1)t
]
contained in (V).

Let
[
C_t
]
be the number of chains and
[
L_t
]
the maximum chain length.

Each chain has one terminal element (u_{m end}) with
[
u_{m end}+t
otin V.
]

Since
[
r(u_{m end})ge1,
]
every chain contributes at least (1) to (3).

Therefore
[
oxed{
B_tge C_t.
}
	ag{10}
]

Also
[
|V|
le
C_tL_t.
]

Hence
[
oxed{
B_t
ge
rac{|V|}{L_t}.
}
	ag{11}
]

Combining (5) and (11),
[
oxed{
|v_t^circ|_2^2
ge
rac{|V|}{L_t}.
}
	ag{12}
]

---

## 4. Insert the true cubic-difference fibre bound

For every nonzero integer difference,
[
r(u)le L=M^{o(1)}.
	ag{13}
]

Since
[
sum_{uin V}r(u)
=
n(n-1)
=
n^{2+o(1)},
]
we have
[
oxed{
|V|
ge
rac{n(n-1)}L
=
n^{2-o(1)}.
}
	ag{14}
]

Thus
[
oxed{
|v_t^circ|_2^2
ge
rac{n^{2-o(1)}}{L_t}.
}
	ag{15}
]

Equivalently:

> **Centered/AP inverse.**  
> If
> [
> |v_t^circ|_2^2le B,
> ]
> then the true cubic difference support (V) contains a (t)-arithmetic progression of length
> [
> oxed{
> L_tge n^{2-o(1)}/B.
> }
> 	ag{16}
> ]

This is an exact characteristic-zero inverse.

---

## 5. Near-principal translation stability is therefore arithmetic structure

The abstract interval countermodel from
`adversarial-verifier-hard-level-centered-lower-no-go.md`
has small centered mass because its support is literally one long interval, hence is full of long progressions in every small step.

Equation (16) shows that the same phenomenon cannot occur for the cubic difference multiplicity sequence without creating a long actual progression
[
u, u+t, ldots, u+(L_t-1)t
subseteq
P(A)-P(A).
	ag{17}
]

So the normalization obstruction has been converted from an abstract Hilbert-space problem into a concrete cubic arithmetic problem.

---

## 6. Stronger variation identity

Translation preserves the full (ell^2) norm:
[
|v_t|_2^2=R_0.
]

Therefore
[
oxed{
|v_t-r|_2^2
=
2(R_0-R_t).
}
	ag{18}
]

When (R_t) is close to (R_0), not only is the boundary small: the multiplicity weights are nearly constant along the internal (t)-chains.

Indeed, decomposing (18) over the maximal chains gives endpoint terms plus
[
sum_{	ext{internal adjacent }u,u+t}
(r(u+t)-r(u))^2.
	ag{19}
]

Thus a near-extremal hard shift forces both

1. long (t)-progressions in the support;
2. near-constant true representation multiplicity along those progressions.

This is stronger than support stability alone.

---

## 7. Why the current B06 progression theorem cannot be inserted blindly

The existing B06 theorem controls normalized cubic chords lying in a supplied score progression **with an additional physical endpoint-stride condition**
[
qmid x-y,
qquad
qasymp n.
]

The progression (17) is an AP in the **full difference support**
[
P(A)-P(A)
]
and does not automatically impose that endpoint stride.

Even on a root-injective native-prime carrier, equal score residues modulo (p) do not force the two endpoints of every represented difference to lie in one common root residue class.

Therefore B06 is relevant methodology but is not yet a black-box payment of (16).

A direct theorem on long APs in the full cubic difference set, or a reduction from the current private/full-label structure to B06's normalized-chord hypotheses, is still required.

---

## 8. Exact successor

There are now two legal continuations for the long branch.

### A. Boundary-rich case

Show that the private-necklace extraction gives enough **distinct weighted boundary elements**
[
u=Y_j-X_i
]
at the hard scalar (t).

Then (4)--(5) provide a direct centered lower before any character synthesis.

### B. Boundary-poor / centered-small case

Use (16) to obtain a long arithmetic progression in
[
P(A)-P(A)
]
with common difference (t).

Exploit the same hard scalar, root-private full-label word, and endpoint data to rule out or pay that progression.

This is a genuine inverse theorem target.

---

## 9. Verifier verdict

**PROVED**

[
oxed{
	ext{full-support hole}
Longrightarrow
	ext{literal pure coordinate of }v_t^circ.
}
]

[
oxed{
|v_t^circ|_2^2
ge
B_t
ge
|V|/L_t
ge
n^{2-o(1)}/L_t.
}
]

So small centered mass forces a long true (t)-AP in the cubic difference support.

**OPEN**

- convert the massive private-necklace family into a sufficiently large distinct boundary-weight lower; or
- pay the long full-difference-support AP inverse.

No Mellin character or modular exactification is used in this checkpoint.
