# C08 checkpoint — near-maximal all-level carry energy splits into an exceptional reflection star or a small-doubling regular carry set

**Status: PROVED structural dichotomy (using the classical Balog--Szemerédi--Gowers theorem in the regular branch). Scalar eighth remains OPEN.**

C08 has reduced the all-exact-level positive square inside one pair-score
residue plane \(C\) to the autocorrelation of the exact pair-score carry
sequence
\[
a(k)=r(C+pk).
\]

The only exact cubic pair-score fibre which may be larger than \(M^{o(1)}\)
is the unique exceptional score \(S_0\) where the depressed pair-sum
constant vanishes.

This checkpoint separates the two possible near-extremizers of the
all-level \(d_C^3\) bound.

If
\[
\sum_{K\ne0}
\left(
\sum_k a(k)a(k-K)
\right)^2
\ge
\eta\,M^{-o(1)}d_C^3,
\tag{1}
\]
then one of the following holds.

### A. Exceptional reflection-star branch

The exceptional exact fibre itself carries a polynomial fraction of the
plane mass, and a polynomial fraction remains outside it:
\[
\boxed{
r(S_0)\ge \eta^{1/2}d_C\,M^{-o(1)},
\qquad
\sum_{S\ne S_0\atop S\equiv C(p)}r(S)
\ge
\eta d_C\,M^{-o(1)}.
}
\tag{2}
\]

The exceptional equation factors as
\[
\boxed{
(X+Y)(X^2-XY+Y^2+\kappa)=0.
}
\tag{3}
\]

The quadratic-norm branch has only \(M^{o(1)}\) integer points, so any
polynomially large exceptional fibre must lie on
\[
\boxed{X+Y=0,}
\tag{4}
\]
equivalently one fixed affine reflection relation between the two physical
roots.

Thus the exceptional near-extremizer is an explicit reflection matching
star, not a generic high-multiplicity score fibre.

### B. Regular high-additive-energy branch

After deleting the exceptional score, let
\[
S_{\rm reg}
=
\{k:a(k)>0,\ C+pk\ne S_0\}.
\]

Then there is a subset
\[
S'\subset S_{\rm reg}
\]
such that
\[
\boxed{
|S'|
\ge
\eta^{O(1)}M^{-o(1)}|S_{\rm reg}|
}
\tag{5}
\]
and
\[
\boxed{
|S'-S'|
\le
\eta^{-O(1)}M^{o(1)}|S'|.
}
\tag{6}
\]

In the near-maximal branch
\[
\eta=n^{-o(1)},
\qquad
d_C=n^{1-o(1)},
\]
this gives
\[
\boxed{
|S'|=n^{1-o(1)},
\qquad
|S'-S'|=n^{1+o(1)}.
}
\tag{7}
\]

So the remaining full \(n\)-scale exact-level loss forces a genuinely large
small-doubling set of **integer pair-score carries**.

This is the precise additive object to feed into the existing
resultant/defect and progression-exclusion machinery.

---

## 1. Separate the unique exceptional score

Fix one residue plane and translate the carry index so the exceptional exact
score, if present, is at \(k=0\).

Write
\[
\boxed{
a=E\delta_0+b,
}
\tag{8}
\]
where
\[
E=r(S_0),
\qquad
b(0)=0,
\qquad
0\le b(k)\le D,
\qquad
D=M^{o(1)}.
\]

Put
\[
B=\|b\|_1,
\qquad
d=E+B=d_C.
\]

For
\[
K\ne0,
\]
\[
A(K)
:=
\sum_ka(k)a(k-K)
\]
decomposes as
\[
\boxed{
A(K)
=
E b(K)+E b(-K)
+
R(K),
}
\tag{9}
\]
with
\[
R(K)
=
\sum_kb(k)b(k-K).
\]

Using
\[
(x+y+z)^2\le3(x^2+y^2+z^2),
\]
\[
\sum_{K\ne0}A(K)^2
\ll
E^2\|b\|_2^2
+
\sum_KR(K)^2.
\tag{10}
\]

Since
\[
\|b\|_2^2\le DB,
\]
the exceptional-star contribution is at most
\[
\boxed{
E_\star
\ll
D E^2B.
}
\tag{11}
\]

The regular contribution is
\[
\boxed{
E_{\rm reg}
=
\sum_KR(K)^2.
}
\tag{12}
\]

Thus any lower bound (1) forces at least one of
\[
E_\star
\gg
\eta M^{-o(1)}d^3
\tag{13}
\]
or
\[
E_{\rm reg}
\gg
\eta M^{-o(1)}d^3.
\tag{14}
\]

---

## 2. Exceptional-star branch forces two large masses

Assume (13).  Absorbing \(D=M^{o(1)}\),
\[
E^2B
\gg
\eta M^{-o(1)}d^3.
\tag{15}
\]

Because
\[
E\le d,
\qquad
B\le d,
\]
(15) implies
\[
\boxed{
E
\ge
\eta^{1/2}d\,M^{-o(1)}
}
\tag{16}
\]
and
\[
\boxed{
B
\ge
\eta d\,M^{-o(1)}.
}
\tag{17}
\]

So a near-extremal exceptional star cannot consist of one huge exceptional
fibre with negligible ordinary mass: both sides are polynomially large.

---

## 3. Classify the exceptional exact pair-score fibre

After affine depression, the exact pair-score equation at the exceptional
value is
\[
X^3+\kappa X+Y^3+\kappa Y=0.
\]

Factor:
\[
\boxed{
X^3+Y^3+\kappa(X+Y)
=
(X+Y)(X^2-XY+Y^2+\kappa).
}
\tag{18}
\]

The second factor is the binary quadratic norm equation
\[
X^2-XY+Y^2=-\kappa.
\tag{19}
\]

For fixed integer \(\kappa\) of polynomial height, the number of integer
solutions of (19) is
\[
M^{o(1)}
\]
by the standard divisor bound in the Eisenstein norm form.  If
\[
\kappa=0,
\]
the positive-definite norm gives only the origin.

Therefore a polynomially large exceptional fibre in (16) must come from
\[
X+Y=0.
\]

Undoing the affine depression
\[
X=3au+b,
\qquad
Y=3av+b,
\]
this is
\[
\boxed{
3a(u+v)+2b=0.
}
\tag{20}
\]

So the exceptional fibre is a fixed affine reflection matching:
one root determines the other.

The star branch is therefore explicitly typed.

---

## 4. Regular branch has large weighted additive energy

Assume (14).

Young gives the universal bound
\[
E_{\rm reg}
=
\|b*\widetilde b\|_2^2
\le
\|b\|_1^2\|b\|_2^2
\le
DB^3.
\tag{21}
\]

Comparing (14) and (21),
\[
\boxed{
B
\ge
\eta^{1/3}d\,M^{-o(1)}.
}
\tag{22}
\]

Thus a polynomial fraction of the plane mass lies on nonexceptional exact
scores.

Let
\[
S_{\rm reg}=\operatorname{supp}(b),
\qquad
m=|S_{\rm reg}|.
\]

Since every nonzero \(b(k)\) is an integer between \(1\) and \(D\),
\[
\boxed{
B/D\le m\le B.
}
\tag{23}
\]

Let
\[
E_+(S_{\rm reg})
=
\#\{x_1-x_2=x_3-x_4:
x_i\in S_{\rm reg}\}.
\]

Every support quadruple contributes weight at most \(D^4\), so
\[
E_{\rm reg}
\le
D^4 E_+(S_{\rm reg}).
\]

Using (14),
\[
E_+(S_{\rm reg})
\gg
\eta M^{-o(1)}
\frac{d^3}{D^4}.
\tag{24}
\]

By (22)--(23), this implies
\[
\boxed{
E_+(S_{\rm reg})
\ge
\eta^{O(1)}M^{-o(1)}m^3.
}
\tag{25}
\]

Thus the ordinary carry support has additive energy within a
subpower/polynomial factor of the maximum possible \(m^3\).

---

## 5. Apply Balog--Szemerédi--Gowers

The classical Balog--Szemerédi--Gowers theorem applied to (25) yields a
subset
\[
S'\subset S_{\rm reg}
\]
with
\[
|S'|
\ge
\eta^{O(1)}M^{-o(1)}m
\tag{26}
\]
and
\[
|S'-S'|
\le
\eta^{-O(1)}M^{o(1)}|S'|.
\tag{27}
\]

This proves (5)--(6).

At near-maximal all-level loss,
\[
\eta=n^{-o(1)},
\qquad
d=n^{1-o(1)}.
\]

Equation (22) gives
\[
B=n^{1-o(1)},
\]
hence by (23)
\[
m=n^{1-o(1)}.
\]

Then (26)--(27) give
\[
|S'|=n^{1-o(1)},
\qquad
|S'-S'|=n^{1+o(1)}.
\]

---

## 6. Translation back to exact pair-scores

Every
\[
k\in S'
\]
corresponds to an exact integer pair-score
\[
S=C+pk
\]
with at least one actual physical ordered pair.

So the regular branch produces a large set of exact pair-scores lying in
one residue class modulo \(p\), whose carry indices have subpower doubling.

By Freiman-type structure over \(\mathbf Z\), such a set is contained, after
the usual quantitative losses, in a low-complexity generalized arithmetic
progression.

The important point for the current project is earlier:

\[
\boxed{
\text{near-maximal cross-}t\text{ loss}
\Rightarrow
\text{large low-doubling exact carry set}
}
\]

unless the explicit affine reflection star occurs.

This is an arithmetic object, not a normalization artefact.

---

## 7. Exact successor

### Reflection-star branch

Use the fixed affine relation
\[
3a(u+v)+2b=0
\]
as a deterministic matching colour.

The remaining ordinary pair-score side has mass
\[
\eta d\,M^{-o(1)}.
\]

The next task is to test whether the scalar surviving carrier can attach
polynomially many distinct exact levels to such a reflection matching while
retaining endpoint-disjointness and the original row/first-prime labels.

### Small-doubling branch

Feed \(S'\) into the existing additive/resultant infrastructure:

- broad resultant/defect dispersion;
- balanced rank-three/progression exclusions where applicable;
- fixed-resultant divisor cuts;
- signed carry Fourier on the legitimate C05 integer frequency.

A proof only needs to rule out this structured carry branch, not arbitrary
all-level participation.

---

## 8. Verifier ledger update

The cross-level proof-order residual is now reduced to three mutually
exclusive possibilities:

1. the scalar chain is genuinely level-diagonal — fixed-\(t\) C02 theorem
   applies directly;
2. the all-level square is large because of the explicit affine
   reflection-star exceptional score;
3. the regular exact pair-score carry set contains a large small-doubling
   subset.

No diffuse fourth possibility remains at near-maximal \(n\)-scale loss.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
