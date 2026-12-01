# A01 — rowwise Kloosterman restriction on every dual hyperbola

Status: **PROVED.**  This removes single-row dual-hyperbola concentration.
The remaining issue is coherence between different first-prime score rows.

Fix a good first prime \(p\nmid6a\), a nonzero score row
\[
\mathcal R_g
=
\{(x,y):P(x)-P(y)\equiv g\pmod p\},
\qquad
N_g=|\mathcal R_g|,
\]
inside the injective root core.

Let
\[
\phi(u)=3au^2+2bu
\]
and define the row transform
\[
L_g(\gamma,r,s)
=
\sum_{(x,y)\in\mathcal R_g}
e_p\!\left(
-\gamma P(x)-r\phi(x)-s\phi(y)
\right).
\tag{1}
\]

For
\[
\kappa\in\mathbf F_p^\times
\]
put
\[
\boxed{
H_g(\gamma,\kappa)
=
\sum_{r\in\mathbf F_p^\times}
\left|
L_g(\gamma,r,\kappa/r)
\right|^2.
}
\tag{2}
\]

## 1. Uniform hyperbola restriction

Expanding (2) over two chords
\[
(x,y),(x',y')\in\mathcal R_g
\]
gives the inner sum
\[
\sum_{r\ne0}
e_p\!\left(
-r[\phi(x)-\phi(x')]
-\frac{\kappa}{r}[\phi(y)-\phi(y')]
\right).
\tag{3}
\]

For the diagonal chord pair this is \(p-1\).

For two distinct chords:

- if both potential differences are nonzero, (3) is a classical
  Kloosterman sum and has absolute value at most \(2\sqrt p\);
- if exactly one potential difference is zero, the sum is \(-1\);
- if both are zero, the sum is \(p-1\).

The last exceptional case occurs only \(O(N_g)\) times.
Indeed \(\phi\) is quadratic, so each value has at most two roots.
For one fixed chord there is at most one distinct candidate first endpoint
with the same \(\phi\)-value and at most one distinct candidate second
endpoint with the same \(\phi\)-value; requiring the candidate pair to
belong to the same score row can only decrease the count.

Therefore
\[
\boxed{
H_g(\gamma,\kappa)
\ll
pN_g+\sqrt p\,N_g^2,
}
\tag{4}
\]
uniformly in
\[
\gamma,\kappa,g.
\]

At the actual first-prime scale,
\[
N_g\le n=p^{1/2+o(1)},
\]
so
\[
\boxed{
H_g(\gamma,\kappa)
\ll
pN_g\,n^{o(1)}.
}
\tag{5}
\]

Thus every individual score row has essentially average-order Fourier
mass on every nonzero dual hyperbola.

## 2. Exact average over the \(C\)-frequency

There is an even sharper averaged statement.

Sum (2) over
\[
\gamma\in\mathbf F_p.
\]
After expansion, \(\gamma\)-orthogonality forces
\[
P(x)=P(x')\pmod p.
\]
The root core has injective \(P\)-values, hence
\[
x=x'.
\]
A fixed score row then also forces
\[
y=y'.
\]

Only the diagonal chord pairs survive, and each contributes \(p-1\) from
the \(r\)-sum.  Therefore
\[
\boxed{
\sum_{\gamma\in\mathbf F_p}
H_g(\gamma,\kappa)
=
p(p-1)N_g
}
\tag{6}
\]
for every nonzero \(g,\kappa\).

This is an exact identity.

## 3. Near-optimality

The total Fourier mass of one row over all nonzero \((r,s)\) is
\[
\asymp p^2N_g
\]
up to the bounded quadratic-potential fibres.  Since there are \(p-1\)
dual hyperbolas
\[
rs=\kappa,
\]
their natural average mass is \(\asymp pN_g\).

Equation (5) is therefore optimal up to subpower factors on the actual
critical scale.

No additional theorem about a single score row can provide the missing
full power saving.

## 4. Exact relation between the opposite rows

The reverse score row is not independent.
Reversing one chord gives
\[
\boxed{
L_{-g}(\gamma,r,s)
=
e_p(\gamma g)\,
L_g(\gamma,s,r).
}
\tag{7}
\]

Hence the actual first-prime three-code transform
\[
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{L_g(\gamma,r,s)L_{-g}(\gamma,r,s)}{N_g}
\]
can be rewritten as
\[
\boxed{
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{e_p(\gamma g)}{N_g}
L_g(\gamma,r,s)L_g(\gamma,s,r).
}
\tag{8}
\]

On the dual hyperbola \(rs=\kappa\), the two row factors in (8) are the
same Kloosterman-restricted family with the two hyperbola coordinates
interchanged.

This is the exact place where cross-row coherence can occur.

## 5. Remaining target

The previous checkpoint reduced the modular residual to the dual
hyperbolas \(rs=\kappa\).  Equations (4)--(6) show that no single
first-prime row can be responsible for excessive dual-hyperbola mass.

Therefore the only remaining harmonic obstruction is:

\[
\boxed{
\text{coherent summation over many distinct }g
\text{ in (8).}
}
\]

The phase
\[
e_p(\gamma g)
\]
is now explicit and should be kept.

The next viable theorem is a **cross-row large sieve** for
\[
\sum_g
\frac{e_p(\gamma g)}{N_g}
L_g(\gamma,r,\kappa/r)L_g(\gamma,\kappa/r,r),
\]
averaged over \((\gamma,r)\), using:

- the exact row populations \(N_g\);
- the actual cubic relation \(P(x)-P(y)=g\);
- the A01 cofactor-chirp orthogonality;
- and the fact that the single-row restriction is already optimal.

Any argument that replaces the sum over \(g\) by its absolute values
throws away the only remaining possible saving.
