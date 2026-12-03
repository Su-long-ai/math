# Support — a genuine two-gap native forecast, in the B02 orientation

This is an actual relative \(H,W\) upper for the two native forward
gaps \(r=x-y,\ t=z-w\) of a closing record, at a **prescribed**
generic native slope \(a\) and small (possibly adaptive) offset menu
\(r-at=\mu\). In particular \(\mu=0\) is the actual switch-ratio
slice \(a=(x-y)/(z-w)\) in [the B02 source](https://github.com/Su-long-ai/math/blob/792af678b1bfa5c2c870be0521b5771879d0af8f/notes/support-two-switch-conic.md).
The slope may have arbitrary integer projective height.
This pays its true relative trace if that slope is already available,
not the whole B02 marginal and not its unsupplied second digit.
No absolute graph voltage or held scalar score is introduced.

Keep the identical actual old source, native prime \(p>720,\ p\equiv
2\bmod3\), weights and good off-axis residue injectivity of the
[one-gap](support-native-relative-one-gap-menu-and-gap-private-fans.md)
and [single-chord affine projection](support-native-relative-linear-chord-menus.md)
notes. In this note the affine forecast uses **both** true gaps.
The same known exact level is kept on all record vertices. The
letter \(t\) in the forecast is the second native gap, not that
held nonzero exact cubic carry.

## 1. A bounded excluded slope list and its leading cubic

Discard the affine Mellin graph as before by the one coefficient
plane. On the live nonaffine case write \(B=M_D(A)\).
In addition to \(a=0,\pm1\), temporarily exclude \(a^2=-1\)
and the following finite algebraic conditions for either
\(\rho^2=-1\), together with their reciprocals:
\[
\begin{gathered}
 (\rho+1/a)^3=1-\rho,\qquad
 (1+a\rho)^3=1-\rho,\\
 a^{-4}+4a^{-3}+6\rho a^{-2}-4a^{-1}-1=0 .
\end{gathered}                                                    \tag{1}
\]
This list has bounded cardinality in the native field,
independent of the physical roots and of the height of \(a\).
The theorem does not declare the whole excluded slope menu
paid on an untagged original source; the lowest-height
members can separately use the existing B02 price.

Take a geometric component of the fixed-offset target chart
with \(A\) nonconstant, and a place where \(A\) has a pole.
Then \(B\) is finite. At least one of \(x,w\) has a pole.
We may use \(x\) as a dominating positive root: otherwise
use the true reversal and swap
\((x,y,z,w)\mapsto(w,z,y,x)\), keeping \(A,B\), reversing
the native voltage sign, and replacing \((a,\mu)\) by
\((1/a,\mu/a)\). This explains closing the list under
reciprocals. The other two roots \(y,z\) cannot dominate
both positive roots, because their common leading slope
would be \(z/y=\rho\) and \(1+\rho^3=1-\rho\ne0\);
the true score equality would be impossible. If \(y,z\)
grow strictly less than \(x\), the native relation gives
\((w/x)^3=-1\) and the leading gap relation forces \(a^3=1\),
so \(a=1\) at an inert prime. This case was excluded.

Thus \(y/x\to\gamma\ne0,\ z/x\to\rho\gamma\).
Write \(w/x\to\eta\). The true leading equations are
\[
    1+\eta^3=(1-\rho)\gamma^3,\qquad
    1-\gamma=a(\rho\gamma-\eta).
\]
The always-present root \((\gamma,\eta)=(1,\rho)\) is
treated separately below. With \(e=a^{-1},\ D=\rho+e,\ v=\gamma-1\),
exact substitution of \(\eta=D\gamma-e\) gives
\[
  v\{(e^3+3\rho e^2-3e-1)v^2
             +3(-1-2e+\rho e^2)v-3(1+e)\}=0 .
\]
The discriminant of the quadratic is
\(3(e^4+4e^3+6\rho e^2-4e-1)\).
Consequently all retained nonbase roots are simple.
The second condition in (1) excludes \(\eta=0\).

A nonbase root also has \(\gamma^3\ne1\).
Indeed for a nontrivial cube root \(\gamma\), write
\(\eta=\rho\gamma\zeta\), \(\zeta^3=1\). The leading gap
relation rules out \(\zeta=1\). If \(\zeta=\gamma\), the
required \(a=1/(\rho\gamma)\) is not in the native field:
Frobenius conjugates \(\gamma\) to \(\gamma^{-1}\) and
takes \(\rho\) to \(\pm\rho\). If \(\zeta=\gamma^2\),
the equality instead gives \(a=\rho\), excluded by
\(a^2=-1\).

## 2. Nonbase pole and the actual source exception curve

On a simple nonbase branch the target leading and constant
orders at \(x=\infty\) depend only on \(a,\mu,\rho,\gamma,\eta\).
Indeed \(z=\rho y+O(x^{-1})\) from bounded \(B\), and
\(w=z+(y-x+\mu)/a\). The exact cubic equation now determines
the constant of \(y=\gamma x+y_0+O(x^{-1})\) uniquely by the
nonzero derivative of its leading equation. It follows that
the two true gap and midpoint pairs have the form
\(a_i x+b_i,\ c_i x+d_i\) to constant order, with
\(a_1=1-\gamma,\ a_2=\rho\gamma-\eta\),
\(c_1=(1+\gamma)/2\), and \(a_1/a_2=a\).
The common true active score has a cubic pole.

Use the first two actual bracket coefficients as in the
single-chord affine projection proof. With source transformed
midpoints \(P_i=m_i-d_i-(c_i/a_i)(j_i-b_i)\), no pole
requires the two actual conditions
\[
 P'_1/a_1-P'_2/a_2=K,\qquad
 P'_1(j'-b_1)/a_1^2-P'_2(s'-b_2)/a_2^2=L .
\]
As there, this cuts \(q_0\) to a bounded-degree source curve.
The two essential hypotheses are both available:
the cubic coefficient at a pole of \(j'\) is
\((\gamma^2+\gamma+1)/(1-\gamma)^2\ne0\);
and in the no-pole linear case the possible leading
\(Z^2\)-coefficient cannot vanish identically since
\((a_1/a_2)^3=a^3\ne1\).
Unlike substituting a freely picked absolute \(H\)-tag,
these are necessary conditions from simultaneous cancellation
of the genuine relative voltage's leading two pole orders.

## 3. The always-present base direction

For \(\gamma=1,\eta=\rho\) both target gaps grow strictly
slower than \(x\). Their true cubic equality forces
\(r/t\to-1\) whenever the gaps are nonzero.
If \(\mu=0\), the exact relation \(r=at\) makes this
impossible for \(a\ne-1\); this gives the cleanest B02 branch.
For nonzero \(\mu\), put \(R=\mu/(1+a)\ne0\). The same
true cubic relation with the affine gap constraint gives
\[
 r=R+r_1/x+O(x^{-2}),\quad t=-R+t_1/x+O(x^{-2}),
 \quad
 t_1=-R^2(1+\rho)/(1+a),\quad r_1=a t_1 .
\]
Indeed \(z=\rho(x-R)+O(x^{-1})\) and comparison of the
linear orders of \(f(x)-f(x-r)\) and \(f(z)-f(z-t)\)
gives \(r_1+t_1=-R^2(1+\rho)\). Both \(r_1,t_1\) are
nonzero. The true active score now has order two.

The coefficient of \(x^2\) in the relative bracket that
can arise from vanishing limiting denominators is
\(-e_j/r_1+\rho e_s/t_1\), with
\(e_j=1_{j=R}-1_{j'=R}\) and
\(e_s=1_{s=-R}-1_{s'=-R}\).
It cannot cancel unless both indicators balance,
since otherwise \(a=\pm\rho\) would be required.
If both ports are singular for both sources, the two native
gaps agree; the prescribed midpoint conic of the one-gap
theorem pays these source pairs. If only the first port is
singular for both sources, the order-three coefficient of
the true voltage requires
\[
      (m-m')/r_1
              =\rho((s+R)^{-1}-(s'+R)^{-1}).
\]
Together with \(j'=R\), this makes \(m'\) rational in \(s'\).
The original native equation then gives \(n'\) up to degree
two, a source curve. If only the second port is singular,
the same argument interchanges the roles and again gives a
source curve.

For the remaining nonsingular ports put
\(U=(j'-R)^{-1},\,V=(s'+R)^{-1}\).
The order-three cancellation fixes \(U=K+\rho V\) for a
known \(K\), and the order-two cancellation gives
\(U m'-V n'=L(V)\) for a bounded-degree function of \(V\).
The corrections \(r_1,t_1\) and the target midpoint constants
only alter that known function. The source conic after
substitution has quadratic coefficient proportional to
\(j'V^2-s'U^2\). Its nonidentity is exactly the one-gap
calculation: multiplying by \(UV\) yields
\[
 R(K^2+2K\rho V)UV+V^3-U^3 ,
\]
whose constant is \(-K^3\), or if \(K=0\) whose leading
coefficient is \(1+\rho\). Thus any source cancellation on
the base direction likewise gives a bounded-degree proper
source potential curve.

## 4. Exact scope of the B02 interface

All the source curves above are prescribed by the true
\(q,d_0\): the other side's actual \(d_0\) gives
\(\mu=(x-y)-a(z-w)\) at the fixed \(a\).
The allowed adaptive
[coefficient-surface payment](support-native-mobius-algebraic-fans-and-fractional-fixed-score.md)
therefore applies exactly as in the single-chord and
one-gap proofs. The matrix plane through \(d_0\) is not
contained in the substituted hypersurface, by the three distinct
actual evaluation constraints and dominance onto the remaining true
\(q_0\) potential. In either freeze the only data used to choose
the surface are kept fixed. Boundedness of the algebraic menus
does not require good reductions of a once-chosen rational
point at every prime.

Off these paid pieces the true relative \(H\) cuts every
fixed-offset component properly, including constant
potential components by the fixed potential 84 argument.
Eliminate a target root with the genuine affine gap relation.
The cubic, quartic and relative voltage equation of degree at
most seven give at most 84 actual completions. The coefficient
cuts were paid at actual \(N^{-1}\) scale; a menu of \(L\)
offsets incurs only its \(L\) cost on the other pieces. The
chosen slope cannot be recovered by feeding the unknown
\(q_0\) or \(d_0\) backwards into the forecast. In particular
every ordinary B02 record has *some* native \(\alpha\), and
summing this conditional answer over all \(\alpha\) would
lose the factor it was meant to avoid. Neither the original
scalar lower nor the distribution of exact \(t_{\rm carry}/p\)
at the remaining varying high slopes is inferred.

The [direct finite regression](../experiments/check_support_native_relative_two_gap_projection.js)
checks true offset fibres including \(\mu=0\) on genuine
native cubic records, the precise leading factor/discriminant
and the finite-gap expansion at the base direction.
It is not evidence for an exact common nonzero integer
carry or a global signed splice. The scalar eighth is open.

## 5. The unit slopes, including the actual ordinary four-root defect

The temporary exclusions \(a=1,-1\) in the generic proof can
be removed. This matters particularly for \(a=1\), since
\(r-t=x+w-y-z\) is the actual ordinary defect. No change in
the cost or freeze orders is needed. Here are the special
pole arguments; all source-potential curves obtained below
are attached to the actual \(q,d_0\) as in Section 4.

**The ordinary defect, \(a=1\).** For \(A=\infty\), the
leading cubic at \(\rho^2=-1\) reduces to
\[
                      3(\rho-1)\gamma(\gamma-1)(\gamma+\rho)=0 .
\]
The base \(\gamma=1\) is treated by Section 3 (only
possible if \(\mu\ne0\)); \(a=1\) does not affect that
argument. For the nonbase \(\gamma=\eta=-\rho\), the
ordinary first two coefficient argument still applies
with \(a_1=a_2,c_1=c_2\) and \(b_1-b_2=\mu\).
In the no-pole source reduction \(j'=s'+\mu\), so the
native \(Z^2\) coefficient is nonzero if \(\mu\ne0\).
If \(\mu=0\), both gaps agree and \(m'-n'\) is constant.
The native condition \((m')^2=(n')^2\) either cuts a
proper curve or would give identical true ordered chords
internally, not live.

For the remaining \(\gamma=0,\eta=-1\) the negative pair
must stay bounded. Otherwise \(z/y\to\rho\) and
\(x+w=\mu+y+z\) is of order \(y\), so
\(f(x)+f(w)\) has leading order \(x^2y\), strictly larger
than the order \(y^3\) of \(f(y)+f(z)\). At this bounded
negative branch \(w=-x+O(x^{-2})\), and the genuine
relative bracket has \(1/x\)-coefficient
\(\Delta y_i-\Delta z_i\), where \(\Delta\) denotes the
difference between the two true source records.
This follows from the target gaps both \(\sim x\), and
the two midpoints \(\sim x/2,-x/2\). Thus constancy
forces the two negative-side source root shifts to agree.
If necessary go to a pole of \(B\) on the **same** component,
swapping positive and negative roles of every vertex.
This preserves the true voltage, sends \(\mu\) to \(-\mu\),
and in the bounded-positive case forces
\(\Delta x_i=\Delta w_i\). If either of the two poles has
another leading branch we already have its adaptive source
curve. Otherwise \(q_0\) is obtained from \(q\) by two
separate fixed-role shifts \(d_+,d_-\). The exact native
identity requires
\[
 f(x_q-d_+)+f(w_q-d_+)-f(y_q-d_-)-f(z_q-d_-)=0 .
\]
Its top cubic is \(-2d_+^3+2d_-^3\), nonzero. The genuine
source potential image is again a bounded-degree curve,
without knowing the finite limits of the opposite shore
or the matrix value at infinity. This finishes \(a=1\).

**The opposite unit slope, \(a=-1\).** The only nonbase
root of the leading polynomial is simple:
its quadratic factor is
\(v[(1+3\rho)v+3(1+\rho)]\). For the nonbase root
the elementary excluded-direction checks are automatic
(\(\gamma,\eta\ne0,\ \gamma^3\ne1\)); for example
\(\eta=0\) would give \((1-\rho)^2=1\), impossible
in the present characteristics. The nonbase proof of
Section 2 applies since \(a^3=-1\).

At the base root both gaps are \(o(x)\) and their sum is
\(\mu\). For \(\mu=0\), the actual native equality gives
\(A+B=2r^2-4\kappa\), while
\(A-B=6r(u+v)\) with \(u+v\sim(1+\rho)x\).
If \(r\) is bounded the first identity cannot give a pole
at \(A=\infty\) and \(B\) finite. If \(r\) has a pole,
the second has strictly higher order than the first
since \(r=o(x)\), again impossible. For \(\mu\ne0\),
the exact next native score balance is
\[
  3\mu x^2+3(1+\rho)r^2x
            +O(xr+x+r^3)=0 .
\]
It forces \(r\) of order \(x^{1/2}\), with
\(r^2/x\to R_*^2=-\mu/(1+\rho)\ne0\);
\(t=\mu-r\). This is a genuinely fractional branch,
not a fixed finite-gap expansion.

The leading true relative bracket term is
\((-\Delta j+\rho\Delta s)x/r^2\).
After this vanishes, the next order \(1/r\) is zero only if
\[
   \Delta m+\Delta n+(1-\rho)\Delta s/2
      -\big(\Delta(j_i^2)+\rho\Delta((s_i-\mu)^2)\big)/R_*^2=0 .
\]
To compute it, use \(u=x-r/2\),
\(v=\rho x+(1/2-\rho)r-\mu/2+O(x^{-1})\), and expand
the actual two denominators \(j_i-r\), \(s_i-\mu+r\) in \(1/r\).
The individual brackets are at most order \(x^{1/2}\),
whereas multiplication of these relative terms by the
true active cubic difference has positive orders
\(5/2\) and \(2\). Source score terms cannot cancel them.
Thus the two equalities above are necessary for constancy.
They give \(j'=\rho s'+\text{constant}\) and
\(m'+n'\) a specified polynomial in \(s'\).
In the native source equation the \((n')^2\) coefficient
is proportional to \(j'-s'\), not identically zero since
\(\rho\ne1\). At exceptional values the midpoint equation
is still a proper line. So this branch also gives the
required bounded-degree source curve, without a restriction
on whether \(\rho\) is in the native field.

Together these arguments remove \(a=\pm1\) from the
exclusion list for both the zero and nonzero offset
versions. Thus a genuinely predicted ordinary defect
is fully compatible with the relative native charge.
No forecast of that defect from the original heavy input
is asserted. The same regression has been extended to
both unit slopes and these leading coefficients.

## 6. A legal moving slope when the closing vertex also reads it

A slope supplied by the actual three-corner record can
also be used if the *same* slope is readable in the
exception payment after fixing only \(q,d_0\).
More precisely the forward freeze needs a short actual
menu of \((a,\mu)\). The reverse freeze may use its own
short menu for \(a\) from \(q,d_0\) alone, and then
\(\mu=r(d_0)-a\,t(d_0)\) is read without either missing
corner. On the exception branch take the union of the
bounded-degree coefficient surfaces over this second
short menu. This changes only the respective menu factors
in the two positive charges. One does not have to use
the original forward forecast in the reverse freeze.

In particular an *actual* equality of B02 native ratios
\(r(d_0)/t(d_0)=j(q_0)/s(q_0)\) is a legitimate case:
with three fixed corners the slope is read from the
true \(q_0\) and the offset is zero; with \(q,d_0\) fixed
it is read from the true \(d_0\). Thus no globally
preselected ratio or agreement with an invented colour
is required on this conditional piece.

If the already actual bank is \(p\equiv11\bmod12\), the
remaining finite slope exclusions (1) and \(a^2=-1\)
are empty in \(\mathbb F_p^\times\). In fact
\(\rho\notin\mathbb F_p\), so the quartic discriminant
cannot vanish there because its \(\rho\)-coefficient is
\(6e^2\ne0\). Expanding \((\rho+e)^3=1-\rho\) and
comparing the \(\rho\)-coefficient would force \(e=0\);
expanding \((1+a\rho)^3=1-\rho\) and comparing the
constant would force \(a=0\). The two unit slopes
are proved in Section 5. This is not license to
replace an already attached prime, or to infer that
the original signed trace has such a ratio agreement.
In the \(p\equiv5\bmod12\) case retain the stated
bounded exceptional slope list.

## 7. The tangent and endpoint directions do not require a slope exclusion

Within this two-gap forecast, all slopes except \(a^2=-1\)
can in fact be used. (The zero slope uses the one-gap
theorem and the two unit slopes were handled in Section 5.)
Here we remove the remaining three algebraic tests (1).
All earlier two-freeze and native-source requirements remain.

At a nonbase root, \(\eta=0\) gives
\(P_{a,\rho}'(\gamma)=-3(1-\rho)\gamma^2\ne0\),
since \(\gamma\ne0\) for the retained nonunit slopes.
Thus the two true gap rates are still nonzero and the
constant-order calculation is the simple-root one.
There is no fractional branch caused by \(\eta=0\)
in this two-gap problem: the linear gap relation
already determines \(w=(\rho+a^{-1})y-a^{-1}x+\mu/a+O(x^{-1})\).
If the top coefficient of the degree-three equation
vanishes, the quadratic factor after removing the base
point is then linear with nonzero leading coefficient:
\(D^3=1-\rho=\rho D^2\) would imply \(D=\rho\), impossible.
Any root with \(\gamma\) diverging relative to this
normalizing \(x\) was excluded by the true dominating-root
orientation. Thus this case also has a simple nonbase
determination. Only the double nonbase tangent remains.

At a tangent, \(\gamma,\eta\ne0,\ \gamma^3\ne1\), and
the base root is separate and simple. If \(\mu\ne0\),
division of the native cubic equality by \(x^3\) gives
a double root with nonzero \(x^{-1}\) term
\(3\eta^2\mu/a\). Hence
\(y=\gamma x+\theta x^{1/2}+y_0+O(x^{-1/2})\).
The first two corrections \(\theta,y_0\) are determined
by the orders \(x^{-1},x^{-3/2}\) of the divided equation.
The bounded opposite potential \(B_\infty=M_D(\infty)\)
enters the divided equation only at order \(x^{-2}\).
Thus the target gap/midpoint expansions through their
constant orders are known from \(a,\mu,\rho,\gamma,\eta\),
without the unknown matrix. If the voltage is constant,
the first relative bracket coefficients in \(x^{-1}\),
\(x^{-3/2}\), \(x^{-2}\) must all vanish. It is enough
to use the first and last of these. The first is the
same source linear constraint as in Section 2. The
last's top homogeneous quadratic in the unknown source
is unchanged: the target \(x^{1/2}\) corrections introduce
only target-dependent linear terms in that source.
In fact the same source-infinity calculation below
then proves that it cuts a proper source curve.

If \(\mu=0\), put \(y=\gamma x+\theta+o(1)\).
The order \(x^{-2}\) of the divided cubic determines
\(\theta^2=\mathcal D(B_\infty)\), an affine function of
the actual \(B_\infty\) with algebraic coefficients
determined by the fixed cubic and leading slopes. This
comes from \(P''_{a,\rho}(\gamma)\theta^2/2\) and the
order-\(x^{-1}\) correction \(B_\infty/(6\rho y)\) of
\(z-\rho y\), plus the linear cubic coefficient.
The source first bracket equation is independent of
\(\theta\). The second is \(F_2+\theta F_3=0\), with
\(F_2\) quadratic and \(F_3\) of degree at most one in
the unknown source variables: terms quadratic in
target-only constants cancel on source subtraction.
It suffices to cut by
\[
                   F_2^2-\mathcal D(B_\infty)F_3^2=0 .
 \tag{2}
\]
Here \(B_\infty\) is the actual rational function of the
crossed map determined by \(q,q_0,d_0\), not a freely
chosen parameter supplied by the unknown source.

We check nonidentity on **each** dimension-two component
of the source locus given by the first relative bracket
equation and the native row. In projective leading source
coordinates \((x',y',z',w')\), the linear equation is
\[
         -\gamma x'+y'+a^2(\eta z'-\rho\gamma w')=0 .
 \tag{3}
\]
No component of the leading native cubic on (3) is
contained in either isotropic potential divisor.
For example at \(A'=0\) set \(w'=\sigma x'\),
\(\sigma^2=-1\). Then (3) gives \(y'=C x'+E z'\)
with \(E=-a^2\eta\ne0\). Restriction of the cubic is
\((1-\sigma)(x')^3-(C x'+E z')^3-(z')^3\).
Its mixed coefficients force \(C=0\) if it vanishes
identically, but then its \(x'^3\)-coefficient
\(1-\sigma\) is nonzero. At \(B'=0\) set \(z'=\sigma y'\)
and solve (3) for \(x'\), now using \(\gamma\ne0\) and
its nonzero \(w'\)-coefficient; the same reasoning applies.
It follows that at a generic infinity place of every
such source component both actual potentials \(A',B'\)
grow quadratically in the source scale.

The top quadratic of \(F_2\) on the source first-equation
hyperplane is \(Z(j'-a s')/a_1^2\), where
\(Z=m'-(c_1/a_1)j'\) at leading order.
The leading native cubic in \((Z,j',s')\) has no component
contained in \(Z=0\): its \(j'^3\) coefficient on this
plane is
\((\gamma^2+\gamma+1)/(1-\gamma)^2\ne0\).
Nor is there a component contained in \(j'=a s'\):
the coefficient of \(Z^2 s'\) there is proportional
to \(a-a^{-2}\ne0\). These nonidentity checks on the
leading homogeneous cubic apply to every factor of the
affine native equation after the linear constraint; the
top homogeneous part of each such factor divides that
leading cubic.

Thus \(F_2\) has genuine quadratic growth at a generic
infinity place of every two-dimensional source component,
which already pays the \(\mu\ne0\) case. In the
\(\mu=0\) case \(B_\infty\) stays finite at these places.
Indeed for fixed \(q,d_0\),
\(\mathcal R=W(q,d_0)/W(q_0,d_0)\to0\) because both
\(A',B'\) diverge, and
\[
               B_\infty=(B_q-\mathcal R B_{q_0})/(1-\mathcal R)
                   \longrightarrow B_q .
\]
Therefore the order-four leading pole of \(F_2^2\)
cannot cancel against order at most two in
\(\mathcal D(B_\infty) F_3^2\). Equation (2) is a
nonidentity after clearing its known denominators
on every such source component. Hence it gives a
bounded-degree proper source potential curve, exactly
the adaptive kind usable with the same two freezes
as before. This completes the removal of the tangent
exclusion, not a removal of the forecast requirement.

The [tangent regression](../experiments/check_support_native_relative_two_gap_tangent.js)
fits actual double directions and tests both isotropic
source restrictions and true residue bucket fibres,
including zero offset and nonzero offsets on pure and
non-pure examples. The remaining \(a^2=-1\) case can
have loss of the cubic active leading term; this note
does not assume its nonconstancy. In the actual
\(p\equiv11\bmod12\) bank that slope is absent; at
\(p\equiv5\bmod12\) these are the only remaining
nonnull slopes excluded here.
