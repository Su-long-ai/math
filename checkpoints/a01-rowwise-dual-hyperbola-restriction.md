# A01 checkpoint — every single score row is already dual-hyperbola flat

**CLAIM — PROVED.**

For one first-prime score row
\[
\mathcal R_g,\qquad N_g=|\mathcal R_g|,
\]
define
\[
L_g(\gamma,r,s)
=
\sum_{(x,y)\in\mathcal R_g}
e_p(-\gamma P(x)-r\phi(x)-s\phi(y)).
\]
For every nonzero dual hyperbola \(rs=\kappa\),
\[
\boxed{
\sum_{r\ne0}|L_g(\gamma,r,\kappa/r)|^2
\ll
pN_g+\sqrt p\,N_g^2.
}
\]
Since \(N_g\le n=p^{1/2+o(1)}\), this is
\[
pN_g\,n^{o(1)},
\]
the natural average scale.

Moreover the \(C\)-frequency average is exact:
\[
\boxed{
\sum_\gamma\sum_{r\ne0}
|L_g(\gamma,r,\kappa/r)|^2
=
p(p-1)N_g.
}
\]

The opposite row satisfies
\[
L_{-g}(\gamma,r,s)
=
e_p(\gamma g)L_g(\gamma,s,r),
\]
so the actual three-code transform is
\[
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{e_p(\gamma g)}{N_g}
L_g(\gamma,r,s)L_g(\gamma,s,r).
\]

**IMPACT.** No individual score row can cause the remaining
dual-hyperbola concentration.  The blocker is now exclusively coherent
summation across many different \(g\)'s.

**NEXT.** Prove a cross-row large-sieve estimate for the last displayed
sum.  The phase \(e_p(\gamma g)\) and the exact \(1/N_g\) normalization
must be retained; taking absolute values over \(g\) discards the only
remaining possible saving.
