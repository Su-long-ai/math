# The physical eighth norm of the untouched four-slot winner, and almost-power angular dispersion

**Proved. The unrestricted scalar moment remains OPEN.** This separates two
kinds of dispersion. The first is a power bound for the *real displacement*
response, on a permissible hereditary counterexample. It bounds the eighth
integral of the original response even after assigning arbitrary weights of
modulus at most one to the original matched octets. The second applies to
any actual bright set of any input with fixed excess and gives a uniform
single-log-log loss in its additive return, without supplying a chart.
Neither proves a small value at the prescribed winning displacement.
The weights in a single norm estimate are fixed as the displacement varies.

Let \(F(v)=\sum_{x\in A}e(vf(x))\) for a fixed integral cubic on \(n\)
actual integer roots in \([-M,M]\). Put \(T_j=\int_{\mathbb T}|F|^j\),
\(T=T_8,\ G=|F|^4,\ C_4(d)=\widehat G(d)\), and
\[
 H(t)=\int G(v)G(v+t)\,dv=\sum_d C_4(d)^2e(dt),\qquad
 C_0=T/T_4^2,\quad \chi=T_6/(T T_4)^{1/2},\quad \tau=T/(n^4T_4).
\]
Thus \(H(0)=T,\ \int H=T_4^2\) and \(\chi,\tau\le1\).
The score label \(d\) is the original two-plus-two difference.
The coefficients \(C_4\) are nonnegative actual counts.

## 1. A strong norm bound, not just a measure bound for near-unit winners

For \(4<p<8\) let \(K=\max_{\varnothing\ne X\subseteq A} T_8(X)/|X|^p\)
and \(b=K n^p/T\ge1\). Let \(W_d\) be any complex numbers with
\(|W_d|\le C_4(d)^2\), and \(H_W(t)=\sum_d W_d e(dt)\). This includes
any fixed complex tagging, cancellation, or removal on the original
octets contributing to these coefficients. Then
\[
 \boxed{\quad
 \int_{\mathbb T}|H_W(t)/T|^8\,dt
 \ \ll_p\ K(n T_6/T)^{8-p}
 = C_0^{-1}\, b\,\chi^{8-p}\tau^{(p-4)/2}.
 \quad}                                                        \tag{1}
\]
In particular, for any fixed such wave the real set with response
at least \(\lambda T\) in absolute value has measure at most the last
quantity times \(O_p(\lambda^{-8})\). There is no change of the angle
parameter and no replacement by congruences or by a different list of
target roots.

Here is a direct proof. For any complex root weights \(a_x\),
\[
 \big\|\sum_x a_x e(f(x)t)\big\|_{8}
 \ll_p K^{1/8}\|a\|_1^{\,1-\zeta}\|a\|_2^\zeta,
 \qquad \zeta=(8-p)/4\in(0,1).                               \tag{2}
\]
Indeed on a dyad \(h\le |a_x|<2h\) the eighth expansion and absolute
values give a norm at most \(2h K^{1/8}\#\{x\text{ in dyad}\}^{p/8}\).
The cardinality is at most \(\min(\|a\|_1/h,\|a\|_2^2/h^2)\). The two
geometric sums meet at \(h=\|a\|_2^2/\|a\|_1\) and converge in opposite
directions since \(p<8\) and \(p>4\); the zero vector is trivial.
This is also consistent with the [hereditary dual spectrum](../notes/hereditary-dual-spectrum.md).

Let \(r(s)\) count the ordered signed three-slot readings \(f(y)-f(z)-f(w)\).
Then \(C_4(d)=\sum_x r(d-f(x))\) and \(\sum_s r(s)^2=T_6\).
Write \(W_d=\omega_d C_4(d)^2\), taking \(\omega_d=0\) at zero
coefficients. Keeping the *same physical label* throughout, we have
\[
 H_W(t)=\sum_s r(s)e(st)\sum_x
              \omega_{s+f(x)}C_4(s+f(x))e(f(x)t).
\]
Put \(U_s=\sum_x C_4(s+f(x))\) and \(V_s^2=\sum_x C_4(s+f(x))^2\).
The two budgets are
\[
      \sum_s r(s)U_s=T,\qquad
      \sum_s r(s)V_s\le \sqrt{T_6\,nT}.
\]
The second uses \(\sum_s V_s^2=nT\), summing over **all** integer
shifts including those with \(r(s)=0\). Minkowski, (2), then Hölder
between these two budgets give
\[
 \|H_W\|_8\ll_p K^{1/8} T^{1-\zeta}
                       (\sqrt{T_6 nT})^\zeta .
\]
This proves (1), including the strong exponent eight without a dyadic log.
The same upper holds with a separate phase of modulus at most one at
every summand of the double sum, not just a phase shared by the label.
For \(D>16\operatorname{diam}f(A)\) a uniform full \(D\)-grid average
of the left side, at *any* translate, equals the true integral: the
eighth expansion has maximum absolute frequency \(16\operatorname{diam}f(A)\).
Smaller projected grids cannot just be declared equivalent.

In a contradiction sequence \(T_8(A_{\rm start})\ge N^{5+\delta}\)
with fixed \(0<\delta<1\), maximize \(T_8(X)/|X|^p\) on its nonempty
subsets for any fixed \(5\le p<5+\delta\). The maximizing \(A\)
has \(b=1,\ n\ge N^{(5+\delta-p)/(8-p)}\), and \(T\ge n^{5+\delta}\).
This is the same legitimate reduction as in the
[shore expansion](original-extremal-shore-expansion-and-physical-deficit.md).
It preserves polynomial height \(M\le n^{C_*}\) after a fixed change in
the exponent. If \(T=n^{6-\gamma+o(1)}\), then
\(T_4=n^{2+o(1)}\) by the true two-slot divisor estimate, so (1) becomes
\[
    \int|H_W/T|^8\ll n^{-2+\gamma(6-p)/2+o(1)}.                 \tag{3}
\]
For instance \(p=5\) gives \(n^{-2+\gamma/2+o(1)}\), better by
\(n^{-\gamma/2+o(1)}\) than the bound \(1/C_0\) from just
\(H\le T,\int H=T_4^2\) and the nonnegative eighth expansion.
The additional factor \(\chi^{8-p}\) in (1) remains useful away from the
minimum-amplitude endpoint. The extremalization requirement must not
be dropped from (3).

## 2. A linked power convolution bound at every middle amplitude

For \(U=F U_3\ne0\) with \(U_3\in L^2(\mathbb T)\), and a probability
density \(\nu\) with \(\int\nu^2=J\), put \(D_U=n\|U_3\|_2^2/\|U\|_2^2\).
Then
\[
 \frac{\|\nu*U\|_2^2}{\|U\|_2^2}
     \ll_p \min\{1,(K J D_U^{8-p})^{1/4}\}.                    \tag{4}
\]
To see this, for each actual integer \(R\) align phases in the sum over
\(x\) with \(|\widehat\nu(R+f(x))|>t\). For their number \(m\),
Hölder and the absolute eighth expansion give
\(tm\le J^{1/8}(K m^p)^{1/8}\), since
\(\|\nu\|_{8/7}\le\|\nu\|_2^{1/4}\).
Therefore stripping one slot and applying Cauchy--Schwarz,
\[
 \sum_{|\widehat\nu(h)|>t}|\widehat U(h)|^2/\|U\|_2^2
       \le\min(1,D_U(KJ/t^8)^{1/(8-p)}).
\]
Integrate against \(2t\,dt\) on \([0,1]\); the exponent
\(8/(8-p)>2\) gives (4). In particular taking \(\nu=G/T_4,\ U=G\)
gives the original four-slot collision restriction
\[
           \frac{\sum_d C_4(d)^4}{T_4^2 T}
           \ll_p (b\,\chi^{8-p}\tau^{(p-4)/2})^{1/4}.           \tag{5}
\]

For \(U\) supported on *any* subset of \(\{|F|\ge V\}\) take
\(U_3=U/F\) there and zero elsewhere. With \(C=V^8/T\) we get
\[
        \frac{\|\nu*U\|_2^2}{\|U\|_2^2}
               \ll_p (bJ/C)^{1/4}(V/n)^{(p-4)/2}.             \tag{6}
\]
Thus on the hereditary extremizer, for \(J\le C n^{o(1)}\) and
\(V\le n^{1-\eta}\) this gives **power** decay for every fixed
\(\eta>0\), not just contraction by a constant. Applied with
\(U=1_E,\nu=1_E/|E|\), (6) bounds the genuine three-angle return
into \(E\). No disjointness or preselection of these shifts is required.

## 3. Angular return without heredity, any amplitude

There is also an estimate on arbitrary inputs in excess which becomes
useful when \(V/n\) is subpower. Suppose \(M\le n^{C_*}, T\ge
n^{5+\delta}\) for fixed \(\delta>0\), \(0<V\le n,\ C=V^8/T\).
Put \(a_n=\log(3n)/\log\log(9n)\). With some \(c,\beta>0\)
depending only on the fixed parameters and \(f\),
\[
 \boxed{\quad
 E\subseteq\{|F|\ge V\},\quad |E|\ge n^{-\beta}/C
 \quad\Longrightarrow\quad
 |E|\sum_h |\widehat{1_E/|E|}(h)|^4
                   \le \exp(-c a_n).
 \quad}                                                       \tag{7}
\]
This strengthens the symmetric near-maximal
[stretched-logarithmic veto](original-angular-return-stretched-log-veto.md).
That result has a separate asymmetric almost-period version.

Here are the details of the inverse step. If false, discretize on
arbitrarily fine cyclic grids as in §2 of that veto, approximating a
measurable trim first inside the open set \(|F|>V/2\).
The normalized additive energy of the bright grid set is at least
\(\exp(-c a_n)/2\) and its density is at least \(n^{-\beta}/(2C)\).
By the [energy theorem of Reiher--Schoen](https://link.springer.com/article/10.1007/s00493-024-00092-5)
and the ordinary sum/difference inequality, it has a subset \(B\)
of relative size at least \(\exp(-O(1+c a_n))\) and doubling
\(K_1\le\exp(O(1+c a_n))\). Indeed doubling follows from the difference
bound by Plünnecke with summand \(-B\).
Take ordinary representatives in \([0,D)\) of that \(D\)-grid subset;
their **integer** doubling is at most \(2K_1\). Apply the
[separated-rank integer cover, §1](original-short-bohr-rank-and-single-log-eighth-saving.md),
a version of [Raghavan's inverse theorem](https://arxiv.org/pdf/2512.11217v2).
It costs
\[
             J_1=\exp(O(\log(6K_1)\log\log(9K_1)))
                      \le n^{O(c)+o(1)}
\]
in both size and number of translates, with rank
\(O(\log(6K_1))=o(\log n)\). Project the chart back to \(\mathbb Z/D\);
the resulting \(S\) need not be proper. A translate contains
\(B'\subset B,\ |B'|\ge |B|/J_1,\ |B'|\le |S|\le J_1 |B|\).
Thus \(D/|S|\le C n^{\beta+O(c)+o(1)}\) and
\(|B'+S|\le4^{o(\log n)}|S|\le n^{O(c)+o(1)}|B'|\).
The [physical heat expansion](original-angular-convex-heat-expansion.md)
applied with threshold \(V/2\) instead of \(V\) contradicts this:
first choose \(\beta<\delta/8\), then \(c\) sufficiently small in all
the absolute losses, so the density exponent is below \(\delta/2\)
and the upper expansion exponent is below \(\delta/7\).
One may take \(D>16\operatorname{diam} f(A)\) arbitrarily large.
No finite-group torsion parameter or proper-box covering conjecture
enters this step.

Two useful consequences, after decreasing \(c\), are
\[
 \sum_h|\widehat U(h)|^4
     \ll C^{-1}\exp(-c a_n)\|U\|_2^4,\qquad
 \frac{\|\nu*U\|_2^2}{\|U\|_2^2}
     \ll (J/C)^{1/2}\exp(-c a_n),                              \tag{8}
\]
for a wave \(U\) of arbitrary phases supported on that bright set
and \(\nu,J\) as in (4), *without* a lower bound on the support.
Indeed the unnormalized fourth Fourier norm of an indicator of
measure \(m\) is at most \(m^{3/4}\); (7) improves it by
\(\exp(-c a_n/4)\) when \(m\ge n^{-\beta}/C\).
The absolute-value majorant is valid by the integral of the
nonnegative product over additive quadruples. Apply Minkowski to
the layer sets \(\{|U|>t\}\), of measure at most
\(\min(1/C,\|U\|_2^2/t^2)\). Integrating the \(3/4\) power of this
minimum gives \(3 C^{-1/4}\|U\|_2\), and the small sets cost at most
the same bound with \(C\) replaced by \(C n^\beta\).
Finite truncation then \(L^2\) convergence suffices. Cauchy with
\(\sum|\widehat\nu|^4\le J\) gives the second assertion.
For \(J/C\) an arbitrary subpower, the displayed factor must still
be paid; a single-log-log decay does not absorb every such cost.

Finally one has, with no hereditary assumption,
\[
                \sum_d C_4(d)^4\ll T T_4^2\exp(-c a_n).        \tag{9}
\]
To verify this, write \(G=\sum_V G_V\) on dyadic amplitude sets.
For \(V\ge V_*=(T/T_4)^{1/4}\), the first part of (8) gives
\(\|\widehat G_V\|_4\ll e^{-c'a_n} T^{3/4}/V^2\).
For \(V<V_*\) use \(|E_V|\le T_4/V^4\) and the direct indicator
majorant \(O(T_4^{3/4}V)\). For these lower levels with
\(V\ge V_*e^{-c'a_n/4}\), (8) still gives
\(O(e^{-c'a_n} T^{1/4}T_4^{1/2})\), since
\(\|G_V\|_2\le4 V^2 T_4^{1/2}\).
For all still lower levels the direct bound sums geometrically and
keeps a factor \(e^{-c'a_n/4}\). There are at most \(O(1+a_n)\)
intermediate dyads. Minkowski and the fourth power prove (9).

**What is not paid.** The [genuine chord lower](original-true-level-chord-return-cascade.md)
still only forces return \(\gg T/(n^{6+o(1)})\). For \(T=n^{6-\gamma}\)
this is a loss \(n^{-\gamma}\), compatible with the upper bounds above.
Even a power saving in the measure of the original winning angles
does not exclude an isolated central winner. A concrete further test
is whether the true chord-sharing identity can force a set of
large-\(H(t)\) angles of measure exceeding the right side of (1)
after the \(\lambda^{-8}\) price, *not* merely a large value at a new
isolated point.
