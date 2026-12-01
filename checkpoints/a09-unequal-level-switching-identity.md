# A09 checkpoint — arbitrary-level switching identity

For a root-pair rectangle let
\[
\alpha=T(U_1)-T(U_0),\qquad
\beta=T(V_1)-T(V_0).
\]
Then the exact pure-cubic mixed-resultant identity is
\[
\boxed{
6\Delta_\square R
=
abK(h,a,b)+2a\beta-2b\alpha+3cd.
}
\]

A02's previous formula is exactly the special same-level case
\(\alpha=\beta\), where the linear score terms combine into
\[
2\Delta(a-b).
\]

Therefore a rich triple fan does **not** automatically inherit the balanced
inverse \((a-b)^{-1}\).  In the general fan one can recover either
\[
\beta\equiv
(6\Delta_\square R-abK+2b\alpha-3cd)(2a)^{-1}\pmod p
\]
or
\[
\alpha\equiv
(abK+2a\beta+3cd-6\Delta_\square R)(2b)^{-1}\pmod p.
\]

The former has fixed inverse \(a^{-1}\) inside one outer fan; the latter has
variable inverse \(b^{-1}\) but a jointly coupled numerator.  Neither is
directly Pascadi's balanced product-coefficient Kloosterman form.

**Next:** quantify the exact translation multiplicity
\[
|\mathcal T_{\mathbf U}\cap(\mathcal T_{\mathbf U}-\alpha)|
\]
of the common-neighbor pair-score set.  A large value activates the true
same-level inverse; uniformly small values give a new translation-dispersion
upper bound.
