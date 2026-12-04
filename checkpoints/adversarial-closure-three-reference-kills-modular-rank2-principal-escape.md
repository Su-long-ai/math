# Adversarial closure verifier — the later three-reference theorem removes the modular dimension-two principal escape

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** dependency/synthesis correction for the long B09 ladder. The unrestricted scalar eighth remains OPEN.

The older checkpoint

\[
\texttt{integrator-parallel-b09-principal-codegree-inverse.md}
\]

leaves a dimension-two modular rank-one correspondence as an exceptional branch of the two-reference principal graph.

That exception is superseded on the same live object by the later theorem

\[
\texttt{b09-three-reference-principal-incidence.md}.
\]

Once combined with the now-proved bank-first root-injective hard-dyad placement, the principal graph has an unconditional fixed-power edge deficit on every superwide long-ladder state set.

---

## 1. Same graph, same physical holonomy

Fix one good root/score-injective native prime \(p\) and one exact nonzero physical transition increment

\[
D.
\]

A transition is

\[
E=(a,b),
\qquad
d(b)-d(a)=D.
\]

For two transitions

\[
E=(a,b),
\qquad
F=(c,e),
\]

the literal B09 rectangle holonomy is

\[
H(E,F)
=
\frac{
\varphi(a,b)\varphi(c,e)
}{
\varphi(a,c)\varphi(b,e)
}.
\tag{1}
\]

The older principal graph uses

\[
H(E,F)\equiv1\pmod p.
\]

The three-reference theorem treats the fixed-holonomy graph

\[
H(E,F)=\lambda
\quad\text{in }\mathbf F_p^\times
\]

for an arbitrary prescribed nonzero \(\lambda\).

Thus

\[
\boxed{\lambda=1}
\]

is exactly the old modular principal graph.

No observable change or new character is introduced.

---

## 2. Root-injective placement is now available on the same long carrier

The bank-first hard-dyad theorem proves that a power-dense marked subsource has

\[
R_{p,t}^{\rm inj}
=
M^{-o(1)}R_t
\]

on globally root/score-injective physical supports \(A_p\).

The private-necklace compatibility theorem then runs the full induced-necklace / canonical-chain / parallel-ladder extraction inside that same \(A_p\).

Therefore every ladder root used by the B09 principal graph lies on a common globally \(p\)-injective support.

All physical residue-lift multiplicities are one.

This closes the old same-carrier placement gate.

---

## 3. Later two-reference geometry excludes the dimension-two escape

The three-reference theorem proves more than the older dimension audit.

For every compatible pair of reference transitions

\[
E_1,E_2,
\]

the two principal equations

\[
H(E_i,F)=\lambda,
\qquad
i=1,2,
\]

have a live common-neighbour locus which is a bounded-complexity union of points and curves in the full four raw coordinates of \(F\).

The key relative-kernel step fixes the first candidate chord and proves the ratio

\[
\frac{\varphi(b_1,e)}{\varphi(b_2,e)}
\]

is nonconstant on the fixed nonzero-score target cubic whenever

\[
b_1\ne b_2.
\]

So the candidate second chord has only boundedly many algebraic possibilities over a fixed first chord.

Hence there is no live surface component dominating the candidate chord plane.

Equivalently, the older alternative

\[
\boxed{
\text{dimension-two modular rank-one correspondence}
}
\]

does not survive on a compatible reference pair in the corrected live chart.

The remaining incompatible reference pairs have uniformly bounded conflict degree and are included in the final \(nN\) term below.

---

## 4. Three-reference principal edge bound

The later theorem obtains, for \(N\) physical transitions on each side,

\[
\boxed{
e(G_\lambda)
\ll
M^{o(1)}
\left(
N^{5/3}+nN
\right).
}
\tag{2}
\]

This holds for every fixed nonzero \(\lambda\).

For the principal graph,

\[
\boxed{
e(G_{\rm prin})
\ll
M^{o(1)}
\left(
N^{5/3}+nN
\right).
}
\tag{3}
\]

This is a same-prime, same-increment, same-physical-transition statement.

---

## 5. Principal fraction on a superwide ladder

Divide (3) by the complete ordered-pair scale \(N^2\):

\[
\frac{e(G_{\rm prin})}{N^2}
\ll
M^{o(1)}
\left(
N^{-1/3}+\frac nN
\right).
\tag{4}
\]

On the superwide long-ladder regime

\[
N\ge n^{1+\eta-o(1)}
\]

for any fixed \(\eta>0\),

\[
\boxed{
\frac{e(G_{\rm prin})}{N^2}
\ll
n^{-c(\eta)+o(1)},
}
\tag{5}
\]

where one may take

\[
c(\eta)
=
\min\left\{
\frac{1+\eta}{3},
\eta
\right\}
>0.
\]

In particular, on the previously used top-word scale

\[
N\ge n^{1+\delta/2-o(1)},
\]

\[
\boxed{
\frac{e(G_{\rm prin})}{N^2}
\ll
n^{-\min((1+\delta/2)/3,\delta/2)+o(1)}.
}
\tag{6}
\]

So a fixed-power majority of physical transition pairs are genuinely **nonprincipal** at the same native prime.

---

## 6. This is stronger than the older KST codegree consequence

The older root-injective two-reference result gave

\[
e(G_{\rm prin})
\ll
M^{o(1)}
\left(
N^{3/2}n^{1/2}+N
\right)
\]

only outside a dimension-two exception.

The new bound (3)

- removes that exception;
- is unconditional on the corrected live root-injective graph;
- and is already fixed-power sparse in every \(N>n^{1+\eta}\) regime.

At \(N\asymp n^2\),

\[
N^{5/3}
=
n^{10/3},
\]

which is not the absolute \(n^3\) endpoint one might ideally want, but it is more than sufficient to show a fixed-power **principal fraction deficit** relative to \(N^2=n^4\).

For positive-to-nonprincipal transfer, the fraction deficit is the relevant quantity.

---

## 7. What this closes

The following former long-branch tasks are no longer independent P0s:

1. same-carrier root-injective prime placement;
2. physical residue multiplicity \(\rho_p\);
3. two-reference dimension-two modular rank-one escape;
4. existence of a fixed-power nonprincipal pair population on a superwide transition set.

The long ladder now has a genuine physical statement:

\[
\boxed{
\text{superwide root-injective transition family}
\Longrightarrow
\text{fixed-power nonprincipal B09 pair fraction}.
}
\tag{7}
\]

---

## 8. What remains

Equation (7) is a **positive pair-count statement**.

It is not yet a coherent one-character Hilbert lower.

A large set of pairs with

\[
H(E,F)\ne1
\]

may distribute over many nonprincipal character values / holonomy labels and cancel after character synthesis.

Thus the remaining long-branch gate is now precisely:

\[
\boxed{
\text{nonprincipal pair abundance}
\longrightarrow
\text{coherent centered one-character / full-frequency mass}.
}
\tag{8}
\]

The existing cycle-holonomy Parseval theorem and uniform-holonomy extremizer show why this is a real gate.

The principal-graph geometry itself is no longer the obstruction.

---

## 9. Verifier verdict

**SUPERSEDED**

The dimension-two modular rank-one branch in the older principal-codegree checkpoint, on the later corrected root-injective live carrier.

**PROVED**

\[
\boxed{
e(G_{\rm prin})
\ll
M^{o(1)}
(N^{5/3}+nN).
}
\]

**PROVED**

For \(N\ge n^{1+\eta}\), the principal pair fraction is power-small.

**LIVE P0**

Convert this genuine physical nonprincipal pair abundance into a coherent signed/full-frequency lower without losing the recovered power to holonomy dispersion.

The unrestricted scalar eighth estimate remains OPEN.
