# The genuine 4|1 prefix may address both native tags

This follow-up sharpens the [original ordinary/native receiver](https://github.com/Su-long-ai/math/commit/d535c991185de784413cb0f39260167a61577db1).
Input is the same complete first quartet, its exact scalar \(t\ne0\),
and its very same good original prime \(p\mid t,\ p>3\), with raw and score
injection on the actual working bank. In addition, a short selector
may depend on **one specified actual raw endpoint of the opposite
quartet**, without spending an extra factor of \(n\). This is a
physical-prefix counting upper, not a supplier of the selector.
The arbitrary scalar eighth remains **OPEN**.

## 1. Fixed actual opposite endpoint and two native tags

Write first-record gaps \(j,k\) and common native score \(g\),
and opposite gaps \(r,s\) and common native score \(h\). The
native literal checkerboard on its live chart is
\[
 H=(g-h)\frac{jk-rs}{(j-r)(k-s)}
   =(g-h)\left(\frac r{j-r}+\frac k{k-s}\right).
\]
Fix the actual opposite head \(x\) of its first chord. Then
\(h=H_x(r)=f(x)-f(x-r)\) is a monic cubic in \(r\). If the
specified actual endpoint is that tail instead, \(h=f(y+r)-f(y)\)
is still monic cubic in \(r\). A specified endpoint of the
other chord is handled by simultaneously exchanging the two
ports; the literal \(H\) is unchanged. No raw endpoint is
replaced by a predicted field root.

* **Native ordinary and native product.** A supplied primitive
  nontrivial native line \(A r+B s=C\) and nonzero \(rs=P\)
  give at most two native gap pairs as before. Now the known
  actual endpoint gives the other actual endpoint of its chord
  by raw injection, without another \(n\). The opposite native
  chord's known score and nonzero gap give at most two actual
  endpoint pairs by the cubic-score quadratic. The exact
  \(t\) is finally tested. Thus each joint tag at this **one
  further actual root** costs \(O(1)\).
* **Native ordinary and literal additive.** If the given line
  determines \(s=\lambda r+\mu\), its intersection with a fixed
  literal \(H=H_0\) after the one actual endpoint is read is
  \[
   (g-H_x(r))(jk-\lambda r^2-\mu r)
         =H_0(j-r)(k-\lambda r-\mu).
  \]
  It is a nonzero polynomial of degree five if \(\lambda\ne0\),
  or degree four if \(\lambda=0,\mu\ne0\) (zero \(s\) is dead).
  If instead the native line fixes \(r\), then live \(g-h\ne0\)
  and \(k/(k-s)\) is nonconstant, giving at most one native \(s\).
  Decode the other three true roots as above. Thus each joint
  tag, even with this actual endpoint addressed, costs \(O(1)\).
* **Native product and literal additive.** Off the matching
  product \(P=jk\), substitute \(s=P/r\) to get
  \[
   (g-H_x(r))(jk-P)r=H_0(j-r)(kr-P).
  \]
  It is degree four and nonzero. If \(P=jk\) and \(H_0\ne0\)
  there is no live solution; \(P=jk,H_0=0\) is the genuine
  tied-product hole and is not assigned this estimate.

A finite joint menu of size \(B_*\) per resulting actual address
costs \(O(B_* n)\) completions of each complete first record,
as the number of possible actual endpoint addresses is at most
\(n\). Thus the same sum \(\sum_{p,t}R_{p,t}\le L n^4\)
gives total \(O(LB_*n^5)\), without a height restriction or an
extra factor of \(p\). The same \(n\)-factor address count is not available for
menus addressed by **two** freely selected opposite roots.

## 2. A first-addressed native gap curve and a root-addressed additive tag

More generally suppose a nonzero bounded-degree **native** gap
curve \(F(r,s)=0\) is fixed once the complete first record and
its original prime and scalar are known. The later menu of
\(H\)-values may depend on one actual opposite endpoint \(x\).
On each geometric irreducible component with both gap
projections nonconstant, discard its intersection with the
dead denominators. Write
\[
 B(r,s)=\frac{jk-rs}{(j-r)(k-s)}.
\]
If \(B\not\equiv0\), the identity
\((g-H_x(r))B=H_0\) can hold on this component at **at most one**
field address \(x\), even with \(H_0\) chosen adaptively.
Indeed \(H_0=0\) cannot be an identity with variable \(r\).
Two distinct addresses with nonzero constants would force the
two cubics \(g-H_x(r),g-H_{x'}(r)\) to be proportional,
so equal by their leading coefficients. Their quadratic
coefficients then force \(x=x'\). The analogous tail formula
has the opposite quadratic sign, with the same conclusion.

For any other \(x\) and indicated \(H_0\) the cleared equation
of degree at most five meets the component in \(O_D(1)\) gap
pairs by Bézout. At the bounded set of exceptional actual
addresses, directly allow all actual rows on that one address:
there are \(O(nL)\) by choosing its actual chord mate and
using nonzero exact opposite score at the original \(t\).
A component with constant \(r\) or \(s\) also costs \(O(nL)\)
directly by native raw injection and the old exact scalar.
If a component is the hyperbola \(rs=jk\), all its live
points have \(H=0\); on this component require that this one
tied tag is not selected. Reducible curves and components
defined only over the algebraic closure cause no additional
problem in these finite intersection arguments. Summed over
one first-record-selected degree-\(D\) curve and then all
native old addresses, the genuine bound is \(O_D(Ln^5(1+B_*))\).

The exact placement matters: the whole bounded-degree native
curve in this section was fixed at the **first** quartet,
while the additive label could see one actual opposite root.
An arbitrary new curve also chosen after that root may simply
be the cleared degree-five additive equation, and the
at-most-one-address proof would no longer apply. The separately
proved linear and single-product native inputs of §1 are
allowed to depend on the real opposite endpoint because of
their nonzero leading coefficients, not by ignoring this issue.

## Regression

Run `python3 -B experiments/verify_ordinary_native_4by1_receiver.py`.
It tests the two polynomial eliminants and paired degree-five
addressing on all original live examples of the old fixed-\(t\)
fixture, and checks the unique-address comparison symbolically.
The test does not infer a native tag supplier.
