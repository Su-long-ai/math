# Two ordinary polar voltages admit simultaneous gauges only through short native carry curves

**Scope.** On a fixed true raw-gap bin of the [ordinary single-pole graph](support-ordinary-old-graph-polar-companion.md), simultaneous separability of the two original leading additive digits is constrained even on an arbitrary sparse physical edge mask. A common pair of sources either has at most two q-native target heads, or all its common targets lie on one explicit affine/quadratic curve of their actual high gap digits. These exceptional curves are not paid at general roster width. No hypothesis currently forces the positive scalar source to be such a jointly gauged graph.

Fix the exact level \(t\ne0\), a fixed actual \(q\)-clean raw-gap bucket \(j_0\bmod q\), and the depth-one edges \(v_q(r-j)=1\) of the original branch. At critical height \(q^2>\max |r-j|\) all its admitted gap differences are depth one. Fix a representative of \(j_0\); define for each true row its actual integer carry \(A=(j-j_0)/q\), then reduce it modulo q. A source with true first head \(x\) and a target with true first head \(z\), carries \(A_x,B_z\), have the exact normalized pair of labels, up to fixed nonzero scalar normalizations in this bin,
\[
 S(x,z)=\frac{P_0(x)-P_0(z)}{A_x-B_z},\qquad
 T(x,z)=(x-z)S(x,z),\qquad P_0(X)=X^2-j_0X.
\]
The denominators and \(S,x-z,x+z-j_0\) are units on the actual relevant edges. Indeed this is the previous note's literal \(\gamma_{\mathrm o}=3j_0^2 S,\,\gamma_{\mathrm g}=-3j_0 T\), and its distinct-head/score private hypotheses. At fixed \(q,t,j_0\), a native head has at most \(L=M^{o(1)}\) layers of actual physical rows (the injective dictionary and gap read its mate, then the exact \(t\) fixes the companion's score). Below one may split into layers with one true row per head, losing only this stated subpower cost; no replacement of old pair weights by uniform lifts is made.

## 1. Two reference rows classify **all** common neighbors on their sparse mask

Suppose on a subgraph of the same genuine edges there are arbitrary native vertex functions with
\[
 S(x,z)=u_x+v_z,\qquad T(x,z)=\alpha_x+\beta_z .
\]
They need not be algebraic or extend off the actual mask. Write \(C_x=\alpha_x-xu_x\), \(D_z=\beta_z+zv_z\). The exact relation of the two actual leading phases gives
\[
                            xv_z-zu_x=C_x+D_z .
\]
Fix two genuinely distinct source heads \(x,x'\). Every common target \(z\) of those two sources obeys
\[
 v_z=c z+d_R,\qquad
 c=(u_x-u_{x'})/(x-x'),\quad d_R=(C_x-C_{x'})/(x-x').
\]
Writing \(u_x=cx+d_L\), \(u_{x'}=cx'+d_L\), put \(d=d_L+d_R\). These coefficients are fixed by the two original source rows and their proposed gauges, before choosing any common target. For each common target, the carry difference equals
\[
 F_{c,d}(x,z)=\frac{(x-z)(x+z-j_0)}{c(x+z)+d},\qquad
 A_x-B_z=F_{c,d}(x,z)
\]
and the analogous equation with \(x'\), with both denominators nonzero because the original \(S\)'s are nonzero. Subtract to obtain the fixed level \(F_{c,d}(x,z)-F_{c,d}(x',z)=A_x-A_{x'}\).

If \(c\ne0\) and \(d\ne-cj_0\), write \(d_0=d/c\); this difference is a constant plus a nonzero constant multiple of
\[
          \frac{(x-x')(2z+d_0)}
               {(x+z+d_0)(x'+z+d_0)} .
\]
This rational function is nonconstant in every characteristic \(q>3\): its numerator has a nonzero linear term while its denominator has degree two. A level equation therefore gives at most two native target heads, regardless of coincident poles or numerator cancellation; only live denominators are admitted. This is an actual two-reference cap on their common neighbors, not a complete-grid hypothesis.

There are two genuine alternatives. If \(c=0\), then \(d\ne0\) on any edge and every common neighbor obeys
\[
                         B_z=P_0(z)/d +(A_x-P_0(x)/d).
\]
If \(c\ne0,\ d=-cj_0\), then every common neighbor obeys
\[
                         B_z=z/c+(A_x-x/c).
\]
These are precisely the native quadratic and affine carry-chart possibilities. In either case the two sources themselves lie on that same template. No restriction on signed choices of the lower chord was used beyond retaining its original exact score.

## 2. Consequence and remaining scale

For a fixed such template and physical target roster, the number of possible \(B_z\) residues is at most \(\min(q,O(1+M/q))\) because they are actual normalized integer gaps in a known raw bin. Each carry residue has at most two corresponding native heads, and each native head has only the real \(L\) exact chord lifts. Thus the bound for a common-neighbor template is \(L\min(n,1+M/q)\). More precisely, if \(m_L,m_R\) are the layer sizes and \(C_*\) is the largest occupancy of **one** affine or quadratic curve above in the actual right roster, the jointly gauged graph has at most
\[
                  O\big(m_L\sqrt{m_R\max(2,C_*)}+m_R\big)
\]
edges, by \(\sum_z\binom{d_z}2\) and the preceding codegree theorem. In particular a \(\rho\)-dense graph on two balanced rosters of size \(m\) requires at least \(\gg\rho^2m\) actual points of one of these special curves (unless the two-neighbor diagonal scale already suffices).

For a fixed pair of original source references the compatible q **attaches** to their nonzero exact raw gap difference whenever those two gaps differ. In the affine alias this also says the genuine signed three-point area
\[
       (x-x')(r-j)-(z-x)(j-j')
\]
is \(0\bmod q^2\). The analogous quadratic expression uses \(P_0(x)-P_0(x')\) in place of \(x-x'\) and \(P_0(z)-P_0(x)\) in place of \(z-x\). These congruences do not force zero as integers at the full critical physical height. The template cap is a genuine gain only on unusually populous raw bins; a typical lower \(\sim U/X\) need not exceed \(M/X\) at critical height. Neither this codegree classification nor the diagonal row action gives a positive original coherent lower, or a bound for a graph with only one of the two gauges.

## 3. The same codegree gives an actual two-additive-frequency fourth upper

One need not assume gauges on a whole graph to use the calculation. Fix two distinct actual source upper heads \(x,x'\) and their carries. A given relative pair
\[
 S(x,z)-S(x',z)=h,\qquad T(x,z)-T(x',z)=\tau
\]
already forces \(S(x,z)=[\tau-(x'-z)h]/(x-x')\). Thus \(S(x,z)=c(x+z)+d\), \(S(x',z)=c(x'+z)+d\) with \(c=h/(x-x')\) and common \(d\) read from the two given levels. The same calculation of \(F_{c,d}(x,z)-F_{c,d}(x',z)\) gives at most two native heads in a generic fibre. For the two forbidden shapes there are now **at most two exceptional relative pairs per fixed source pair**: when \(c=0\), \(d\) is pinned by
\[
            d(A_x-A_{x'})=P_0(x)-P_0(x'),
\]
and when \(c\ne0,d=-cj_0\), \(c\) is pinned by
\[
                  c(A_x-A_{x'})=x-x'.
\]
The right sides are units for two distinct heads in the actual signed-private raw bin (equal midpoint squares at a fixed raw gap would give signed-reflected chords). If \(A_x-A_{x'}=0\) the respective exception cannot occur. In either permitted exception all true common targets are on their stated single carry curve. 

Let \(w_{xz}\) be any actual old edge weights bounded by \(w_*\), and \(a_{xz}\) any fixed coefficients of modulus at most one, including a fixed literal native Mellin twist. Set \(B_{\xi,\zeta}(x,z)=w_{xz}a_{xz}e_q(\xi S(x,z)+\zeta T(x,z))\) on the actual physical matrix. Expanding the fourth trace and applying genuine Haar orthogonality over the two additive frequencies groups each actual source pair by the preceding relative labels. Generic fibre count \(\le 2L\) costs \(L m_R\) per source pair after taking absolute values of the unchanged edge weights; the two exceptional labels cost at most \(2C_*^2\). Pairs sharing a source head have \(L\)-bounded multiplicity and cost \(L m_L m_R^2\). Therefore
\[
 \mathbb E_{\xi,\zeta}\|B_{\xi,\zeta}\|_{S_4}^4
 \ \ll Lw_*^4\big(m_L^2m_R+m_Lm_R^2+m_L^2 C_*^2\big).
\]
Restricting both additive frequencies to nonprincipal with their usual average changes this upper by only a bounded factor, by positivity of the Schatten moment. In a true balanced \(m\)-row dense block it is a power upper relative to the positive fourth scale unless some genuinely native carry line has occupancy nearly \(m\). This is an upper in the **joint** two-additive-frequency family: no matching lower is asserted there, and it cannot be substituted for the old single additive frequency. There is also no claim that the exceptional native line gives an exact integer chart at this height.

[Regression](../experiments/support-ordinary-joint-gauge-carry-codegree.js) checks both exceptional algebraic forms and the exact finite-field codegree calculation in 6,120 generic tests. The two normalized formulas used here are separately checked on the genuine integer ordinary-three-pole fixture in [the polar companion regression](../experiments/support-ordinary-old-graph-polar-companion.js); the finite-field exceptional templates in the new regression are not represented as high-density physical fixtures.
