# An actual-source witness for normalized parameter depth

For the pure shared elliptic degree-nine chart family, depths of
the normalization modulus at multiplicative degeneration, and
depths of the leading projective coefficient at its drops,
are witnessed by fixed polynomial values on the true first
actual triple. The witness is independent of which attached
chart through that triple is chosen. This refines the earlier
[support-only bad-prime witness](elliptic-normalization-good-reduction-descent.md),
but it does not give the numerical source-jet threshold by itself.

## 1. The two fixed fibres of the compact shape curves

Work on the fixed normalized score-one surface. On each
one-dimensional component of its actual degree-nine genus-one
shape space, take the smooth projective normalization \(B\).
There are finitely many such components. Remove fixed finite
image-parameter exceptions (intersections and singular branches)
or choose an actual lift to \(B\); the local assertions apply
to each such lift. The section is in the fixed space
\[
               \Phi=\alpha s^3+T'Q_2+T'^2L_1+dT'^3 ,
\]
up to scalar, by the prescribed contact flex. The resulting
section line defines a morphism from \(B\) to its projective
coefficient space. The normalization \(j=j(b)\) is a rational
function on \(B\), as it is the modulus of the generic
pointed normalization, hence defines a morphism to
\(\mathbb P^1\). The pole fibre of \(j\) and the vanishing
fibre of the leading coefficient \(\alpha\) are finite
geometric sets (possibly empty for a constant \(j\)).
The leading coefficient is generically nonzero.

Enlarge a single fixed number field \(K\) to define all
these fibres, local parameters and section lines. Spread the
fixed smooth models, points and local defining identities over
its integers with a fixed integer inverted. Outside a fixed
finite set of residue characteristics the marked fibres are
unramified as sets of residue points and their multiplicities
are the same as in characteristic zero. For a point \(b_0\)
in the pole fibre of \(j\), choose a local uniformizer \(u\)
and write \(j^{-1}=u^{m_0}\) times a unit there. In a local
projective pivot frame the specialized section satisfies
\[
          \operatorname{coeff}(\Phi_b-\Phi_{b_0})\in (u).
\]
Both statements hold integrally near the corresponding
good specializable fibre point, after the fixed primes
are deleted. For a point \(b_0\) in the leading-drop fibre,
use instead \(\alpha/\mathrm{pivot}=u^{m_0}\) times a unit.
These are ordinary one-dimensional local divisor statements
on a fixed smooth model, not a bound on how many true
sources use one chart.

## 2. Evaluate at the actual point before taking norms

An actual integer triple \(P=(X,Y,Z)\) has exact nonzero
score \(L=X^3+Y^3+Z^3\). Write \(\theta^3=L\), and transport
the point to \([X:Y:Z:\theta]\) on \(S_1\).
For any good numerical prime \(p\), assume a chosen
shape \(b\) through this actual point has \(v_p(j(b))<0\).
Its reduction is in the fixed pole fibre. Use an extension
of the normalized valuation \(v_p(p)=1\) in which all
shape and score scalars are defined. At the associated
limit \(b_0\), the local identities imply
\[
 v_p\left(\Phi_{b_0}(X,Y,Z,\theta)\right)
                  \ge v_p(u(b))
                  =\frac{-v_p(j(b))}{m_0}.
\]
Indeed all four actual coordinate entries are integral over
that valuation ring, the exact current \(\Phi_b\) vanishes
there, and its coefficients in the local pivot frame differ
by \(u\). This works also at a prime dividing \(L\):
\(\theta\) is still integral. It is a statement about
normalized score-one coefficient depth, not primitive
coefficient depth before that score scaling.

For a leading drop let \(A_p\) be the valuation of the
actual leading coefficient relative to a local primitive
pivot, so \(A_p>0\). The identical reasoning at a limit in
the other fixed fibre gives
\[
 v_p\left(\Phi_{b_0}(X,Y,Z,\theta)\right)
                           \ge A_p/m_0 .
\]
The valuation and local pivot are taken after normalization
to score one; the claim is independent of the choice of
unit pivot.

## 3. Fixed integer witnesses and their limitation

For either marked fibre inventory form the product \(F\)
of its fixed limiting sections on the ambient score-one
surface, with fixed scalar denominators cleared. Use 1 if
the fibre is empty for all relevant components. All factors
are nonzero on the integral \(S_1\) because independent
sections with the fixed contact cannot be multiples of the
score cubic. Define the fixed integer polynomial
\[
 \Gamma(X,Y,Z,L)=
  \operatorname{Norm}_{K/\mathbb Q}
    \operatorname{Res}_{w}\bigl(w^3-L,F(X,Y,Z,w)\bigr) ,
\]
with any remaining fixed coefficient denominators cleared.
The norm is a product of conjugate polynomials, not a
norm on each coefficient. At primes under discussion all
its factors have nonnegative valuation at the actual
inputs. At least one factor contains the true limit
evaluation from \S2. Thus, with a fixed finite \(m_{\max}\)
depending only on the inventory,
\[
 \begin{split}
         (-v_p j(b))_+ &\le m_{\max}\,v_p(\Gamma_\infty(P,L)),\\
         A_p          &\le m_{\max}\,v_p(\Gamma_{\rm lead}(P,L))
                                      \quad(A_p>0).
 \end{split}
\]
These inequalities hold simultaneously for *every*
chosen chart through the same actual \(P\) with the
specified family and valuation. The integer witnesses
have polynomial height at actual inputs. After substituting
\(L=X^3+Y^3+Z^3\), neither is identically zero: on each
nonzero geometric score surface the fixed factors are
nonzero functions by transport to \(S_1\).
Their exceptional zero sets are therefore paid by a fixed
bounded-degree source polynomial and the elementary
fixed-score completion, as in the existing incidence cut.

The coefficient \(m_{\max}\) and degree of the fixed
witness product need not be small. This is why the depth
certificate does not assert a total \(D/R\) exponent
less than \(5/4\). A possible use is to take a genuine
common prime power divisor of many actual source values
on one chart and compare it with independent archimedean
or thin-cover information. Such a common-depth saving
is not inferred just from this support product.
