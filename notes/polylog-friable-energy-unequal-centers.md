# Paying more of the true joint rational frequency receiver

17 December 2026 UTC. **Unconditional partial bounds, not a proof of
S01.** The geometric transition to unequal rational centers no longer
marks the end of the paid region. A two-sided count of actual arc
intersections plus local fourth moments pays every unequal-center box
a fixed distance beyond the transition, even at unequal resolutions.
Some much deeper unequal and equal boxes are paid separately.

Use the near-critical two-private-mark reduction from
[the previous note](polylog-friable-energy-asymmetric-centers.md).
Thus \(C,D\) are coprime squarefree native labels, \(U=T/C,V=T/D\),
\(v_C=\log_T C,v_D=\log_T D,v=v_C+v_D\), and the actual positive
integrand is
\[
 G(\theta)=|F_U(C\theta)|^2|F_V(D\theta)|^2,\qquad I=\int G.
\]
Each \(F_H\) is supported on its genuine cofactor stock at height
\(H\), with nonnegative coefficients at most one.
The full stock satisfies \(E_H\le\mathcal E(H/T)^\beta\); here \(E_H\)
can also denote the fourth moment of any such substock.
The failure lower to beat per retained label is
\(\mathcal E T^{-2t-o(1)}\), where \(t\le v-2\rho+o(1)\),
\(v_i\le 3\rho/2+o(1)\), and \(\rho<1/12,\ \beta<3/4\) can
be as close to their limits as needed. All numerical statements
below are with fixed strict slack and ignore \(T^{o(1)}\) factors.

For single-shore approximants \(a/q,b/q'\) reduced, use scales
\(q\asymp Q_1,\ q'\asymp Q_2\), and \(
q+U|q C\theta-a|\le R_1\),
\(q'+V|q'D\theta-b|\le R_2\), with consistent lifts modulo one.
Dirichlet permits \(R_1\ll\sqrt U,\ R_2\ll\sqrt V\); only these
natural ranges need be used for an upper bound. Enlarge the two
physical arc radii to fixed \(w_i\asymp R_i/(TQ_i)\). Use
\(r_i=\log_T R_i,\ p_i=\log_T Q_i,\ x_i=r_i-p_i\ge0\)
up to dyadic slack. At overlap the exact integer determinant
\[
 k=aDq'-bCq
\]
satisfies \(|k|\ll K=CD(R_1Q_2+R_2Q_1)/T\).
If \(K\) is a fixed power smaller than one there are no unequal
centers. Otherwise interpret all bounds with the harmless fixed
constants from the enlarged radii.

## 1. Two-sided sampling of unequal arc intersections

Let
\(\kappa=r_1+r_2-(1-v)\), \(u_1=1-v_C,u_2=1-v_D\),
and
\[
     \Delta_i=((\beta-1/3)u_i-r_i)_+ .
\]
Then the integral over the actual unequal-center box is at most
\[
 \mathcal E\,T^{-(1+\beta)v/2+\kappa+|r_1-r_2|/2
                       -(\Delta_1+\Delta_2)/2+o(1)}.          \tag{1}
\]
Arbitrarily small fixed exponents can replace \(o(1)\) in this
bound. The proof does not suppose either amplitude is small.

**A real common sample and exact multiplicity.** Sum over the
overlapping arc pairs, and in each choose one physical \(\theta_*\)
maximizing \(G\) on the intersection. Cauchy on the two actual
squared values bounds that sum by the square root of the product
of their separate sampled fourth sums. It remains to count these
same samples with multiplicity. Their physical intersection length
is \(O(\min(w_1,w_2))\).

For the \(U\) coordinate \(C\theta_*\), fix an interval of length
\(1/U\). The reduced \(a_0/q\) about which the first coordinate
lies has only \(O(1)\) possibilities: these fractions with
\(q\asymp Q_1\) are spaced by \(\gg Q_1^{-2}\), and the interval
is enlarged by \(O(R_1/(UQ_1))\), with \(R_1 Q_1\ll U\).
For any such fraction write \(a=a_0+iq,\ i\bmod C\), and fix the
signed nonzero \(k\). The other lifted center has first projection
\(a_0/q-k/(Dqq')\) modulo one. It lies within \(O(R_2/(UQ_2))\)
of the chosen interval. Varying \(q'\asymp Q_2\) therefore restricts
\(q'\) to \(O(1)\) intervals of length
\(O(CD q Q_2 R_2/(T|k|))\), by the derivative of \(1/q'\).

Write \(e=(D,q)\). Necessarily \(e\mid k\); the congruence
\(a_0Dq'\equiv k\bmod q\) puts \(q'\) in one progression of
step \(q/e\). For any such \(q'\) the number of lifts \(i\)
is at most \((C,q')\), by solving the remaining congruence
modulo \(C\); then \(b\) is determined. Bound the lift count by
\(\sum_{d\mid(C,q')}d\). For each \(d\) one also has \(d\mid k\),
and \((d,e)=1\); the step in \(q'\) is now
\(\operatorname{lcm}(q/e,d)\). After multiplication by \(d\)
the count per \(k,d\) is at most a constant times
\[
 d+\frac{CD Q_2 R_2 e}{T|k|}(d,q/e).
\]
Summing over \(d\mid C\) and nonzero \(k\) divisible by \(de\)
costs \(T^{o(1)}(K+CDR_2Q_2/T)\); for the second term use the
harmonic sum and \((d,q/e)\le d\). The first-shore density in
any \(1/U\)-interval is therefore at most
\(M_1=T^{o(1)}(K+CDR_2Q_2/T)\). Interchanging shores gives
\(M_2=T^{o(1)}(K+CDR_1Q_1/T)\).
This counts samples even if several arc pairs give the same
sample; no independence of numerator addresses is used.

**Localized fourth sums.** For \(H=U\) or \(V\), a multiset of
density \(M\) on intervals of length \(1/H\), all within its own
projected rational arcs \(q\asymp Q\), satisfies
\[
 \sum_{z\,{\rm sampled}} |F_H(z)|^4
 \ll T^\varepsilon M\min\{H E_H,\ RQ E_H+R H^{4/3}\}           \tag{2}
\]
up to a negligible additive error, for any fixed \(\varepsilon>0\).
Indeed reproduce \(F_H^2\), of frequency at most \(2H\), with a
smooth periodic kernel bounded in absolute value by
\(C_A H(1+H\|z\|)^{-A}\) and of bounded \(L^1\) norm.
Cauchy bounds each sample by the convolution of
\(|F_H|^4\) with the absolute kernel. The kernel sum is \(O(MH)\);
outside the arcs thickened by \(T^{\varepsilon/2}/H\) it is
\(O(MH T^{-B})\) for arbitrary fixed \(B\), by choosing \(A\).
This proves the global term, or reduces the local term to the
integral over the thickened arcs. Cover by radius
\(O(T^{\varepsilon/2}R/(HQ))\) about each unit \(a\bmod q\)
and complete the numerators for each \(q\).
The zero Fourier coefficient costs \(O(T^{\varepsilon/2} RQ/H)E_H\).
For each nonzero actual Fourier frequency \(s\) Ramanujan gives
\(|c_q(s)|\le(q,s)\) and \(\sum_{q\asymp Q}(q,s)\ll Q T^{o(1)}\).
The absolute coefficient sum is at most \(H^{4/3+o(1)}\).
This gives the local term of (2).

Relative to \(H\mathcal E(H/T)^\beta\), (2) gives gain
\(T^{-\Delta_i+\varepsilon+o(1)}\) on shore \(i\), since
\(u_i-r_i-p_i\ge(\beta-1/3)u_i-r_i\). If
\(r_1\le r_2\), then \(M_2\le T^{o(1)} K\) and
\(M_1\le T^{r_2-r_1+o(1)}K\), by writing
\(\log_T K=\kappa-\min(x_1,x_2)+o(1)\);
also \(\min(w_1,w_2)K\ll T^{\kappa-1}\).
The exchanged case is symmetric. Multiplication of the two
sample bounds, and \(\sqrt{UV}=T/\sqrt{CD}\), gives (1).

**What it pays.** At equal resolutions (no denominator balance
needed), it pays \(\kappa<5/96\) with fixed slack in the limiting
worst bin \(v_C=v_D=1/8,\ t=1/12,\ \beta=3/4\). Indeed
\((1+\beta)v/2-2t\ge4\rho-(3-\beta)v/2\ge(3\beta-1)\rho/2\).
Even at completely asymmetric resolutions it pays
\[
                R_1R_2\le T^{1-v+\kappa},\qquad
                \kappa<1/64                                   \tag{3}
\]
with fixed slack by choosing the mark constants sufficiently
close to the limits. For example if \(r_1\le r_2\), the net
imbalance term in (1) is at most
\((1-v_D)/4-(\beta-1/3)(1-v_C)/2\).
Use \(r_1+\Delta_1\ge(\beta-1/3)(1-v_C)\),
\(r_2\le(1-v_D)/2+o(1)\), and \(\Delta_2\ge0\).
Subtract this from \(4\rho-(3-\beta)v/2\); the result decreases
in both \(v_i\) and tends to \(1/64\) at \(v_i=3\rho/2\).
The opposite ordering gives the same bound. These are
genuinely nonzero-determinant results, not the earlier
forced-common-center argument.

## 2. Deeper unequal sectors: exact numerator cancellation and residual gcd

One can get a different useful bound by retaining the true
arithmetic factors of the pair. Partition by
\(L_1=(a,C),\ L_2=(b,D)\) and put
\(C_0=C/L_1,\ D_0=D/L_2,\ a'=a/L_1,\ b'=b/L_2\).
There are divisor-many such choices, and
\[
 k_0=a'D_0q'-b'C_0q=\frac{k}{L_1L_2},\quad
 g_0=(C_0q,D_0q'),\quad e_0=(g_0,D_0),\quad f_0=(g_0,C_0).
\]
Let the box additionally require \(g_0/(e_0f_0)\ge L\ge1\);
one should not impose this condition on the unreduced gcd
and then also count \(L_1L_2\). With these genuine factors kept,
a positive direct integrated Cauchy bound is
\[
 J\ll
 \mathcal E T^{o(1)}(CD)^{-(1+\beta)/2}
 \frac{K\sqrt{R_1R_2}}{L L_1 L_2}
             (Q_1^{-1}+Q_2^{-1}).                             \tag{4}
\]
To see this, fix a reduced numerator \(a'\bmod q\) and an exact
\(g_0\mid C_0q\). There are \(O(K/(L_1L_2 g_0))\) signed
nonzero possibilities for \(k_0\). For each, \(q'\) lies in
one class modulo \(q/e_0\), yielding \(O(1+Q_2 e_0/Q_1)\)
options. The remaining lift modulo \(C_0\) has at most
\(f_0=(C_0,q')\) choices and \(b'\) is then fixed.
Since \(e_0,f_0\) are coprime and \(g_0\ge L e_0 f_0\),
the true numerator multiplicity is at most
\(T^{o(1)}K(1+Q_2/Q_1)/(L L_1L_2)\). The symmetric bound
holds on the other shore.

Apply Cauchy to the measure space of pairs of arcs and \(\theta\)
in their intersection; in each resulting fourth norm enlarge
the integral to that shore's full arc. For fixed displacement
\(\delta\) from the center, the actual first amplitude there is
\(F_U(L_1 a'/q+C\delta)\). Because \((L_1,q)=1\) by original
reduction, multiplication by \(L_1\) permutes the reduced
fractions for this \(q\). The ordinary additive large sieve
on these commonly translated reduced fractions costs
\(O((U+Q_1^2)E_U)\). Integrate \(|\delta|\ll w_1\).
With the symmetric estimate and \(Q_i^2\ll T^{u_i}\),
this proves (4).

For instance, at the limiting worst bin with
\(r_1=r_2=p_1=p_2=.437\), \(K\) has exponent \(.124\).
The subset with \(L_1=L_2=1\) and residual gcd \(L\ge T^{.08}\)
then has loss \(.044<5/96\).
At \(r_1=r_2=p_1=p_2=.435\), the subset with actual
\(L_1,L_2\ge T^{.04}\) has loss at most \(.04<5/96\),
regardless of the residual gcd. These examples have strict
margins after small permitted perturbations; neither is
a claim that these arithmetic factors typically occur.
This upper can be minimized with (1).

## 3. Small genuine denominator on one shore, with any opposite center

One further bound does not require a second approximant.
Restrict to first arcs with \(q\asymp Q_1\) and optionally
\(L_1=(a,C)\), with \(C_0=C/L_1\). Completing the numerator
lifts yields
\[
 J\ll T^{o(1)} V^{2/3} C_0^{2/3}
       \frac{R_1}{T} U^{1/3}
       \left[Q_1+\left(\frac{TQ_1}{C R_1}\right)^{1/3}\right].  \tag{5}
\]
When \(C_0\) is in a fixed polynomial range its \(2/3\)
power can be lowered by a fixed constant via the
[true mixed-cell second moment](polylog-friable-energy-mixed-cell-ap.md).

Indeed write the first center as \(a'/(C_0q)\), with
\(a'=a_0+qj,\ j\bmod C_0\). The first amplitude at common
displacement \(\delta\) is independent of \(j\).
The exact sum of the second squared amplitudes over all
\(j\) is bounded by \(C_0\sum_{C_0\mid h} r_V(h)
\ll T^{o(1)} V^{2/3}C_0^{2/3}\) because \((C_0,D)=1\);
complete the lifts before taking the positive cofactor
count bound. Here \(r_V\) is the actual weighted
autocorrelation. Now complete \(a_0\bmod q\) on the
first shore after the harmless permutation by \(L_1\).
Physical integration contributes \(q w_1\asymp R_1/T\),
times the sum over \(q\asymp Q_1\) of zero and nonzero
coefficients with \(q\mid h\). The zero term costs
\(Q_1 U^{1/3+o(1)}\). A true nonzero \(h\) has only
divisor-many such \(q\), and the interval transform
is bounded relatively by
\(\min(1,TQ_1/(C R_1|h|))\).
Finally \(\sum_{0<|h|\le H}r_U(h)\ll T^{o(1)}U^{1/3}H^{1/3}\)
by the genuine short-interval smooth cap for each fixed
first root. Sum the transform dyadically. This proves (5)
with no signed projection substituted for a positive integrand.

Uniformly through both natural Dirichlet caps, (5) pays
\(Q_1\le T^{1/8-\epsilon}\) for any fixed \(\epsilon>0\)
by taking mark slack small enough, even with no numerator
cancellation and arbitrary opposite center. For the
nonzero term its exponent minus \(\beta-2t\) is at most
\(2/3-\beta+\rho/2+p_1/3+o(1)\); the zero term is at most
\(1/2-\beta+3\rho/4+p_1+o(1)\).
The factor \(L_1^{-2/3}\) additionally pays some larger
\(Q_1\) with actual numerator cancellation.

## 4. Deeper equal centers with small residual denominator

Write the common center in lowest terms as \(b_0/d\);
set \(m_1=(d,C),\ m_2=(d,D),\ d=m_1m_2 k\) and
\(B=\min(R_1m_1,R_2m_2)\) as in the preceding note.
For \(1\le k\le K_0\), keep the smooth physical arc
transform at width \(w\asymp B/(T m_1m_2 k)\), rather
than replacing it by its width on all frequencies.
The common-center bound for this sector is
\[
 J\ll T^{o(1)}\left[
   \frac{R_1R_2}{T} I+
        \frac{(UV)^{2/3}}{T} B^{2/3}K_0^{1/3}\right]          \tag{6}
\]
for each \(m_1,m_2\) (divisor-many). It can also be
minimized against the earlier unsmoothed estimate.

Use a fixed smooth nonnegative bump majorizing each arc.
Its transform at a true frequency \(s\) is
\(O_A(w(1+w|s|)^{-A})\). The zero coefficient is
separated first, as before. For nonzero \(s\), after
the Ramanujan bound the sum \(\sum_{k\le K_0}(k,s)/k\)
still costs \(T^{o(1)}\), but one can retain the uniform
decay \( (1+|s|/H_0)^{-A}\) where \(H_0=T m_1m_2K_0/B\).
On the genuine four-root frequency
\(s=C(x-x')+D(z-z')\) keep the exact two native gcd
weights. For \(e_i\mid m_i\), first require
\(z'\equiv z\bmod e_1\). Fix \(x,z,z'\);
then \(x'\equiv x\bmod e_2\) and \(|s|\le H\) put
\(x'\) in that AP inside an interval of length \(O(H/C)\).
Relative to the ordinary genuine pair budget this saves
\((H/T)^{1/3}\) for \(H_0\le H\le T\).
Here \(H_0\ge T/B\ge T^{.4-o(1)}\), while
\(C e_2\le T^{.25+o(1)}\), so there is no loss from
the extra endpoint of the AP. Expand the two gcd
weights by \(\varphi(e_i)\), then use a dyadic tail
and the smooth decay. The previous nonzero bound
\((UV)^{2/3}B/[T(m_1m_2)^{1/3}]\) is multiplied by
\(\min(1,(m_1m_2K_0/B)^{1/3})\), proving (6).
If \(H_0>T\) there is no claimed extra saving, and the
stated right side still bounds the unsmoothed term.

The Dirichlet caps give \(B\le T^{1/2+v/4+o(1)}\).
Writing \(K_0=T^{\kappa_0}\), the second term of (6)
has exponent at most \(2/3-v/2+\kappa_0/3\).
Relative to the required exponent \(\beta-2t\) this is
at most \(2/3-\beta+\rho/2+\kappa_0/3+o(1)\).
Thus \(k\le T^{1/8-\epsilon}\) pays uniformly even
in the deeper equal-center region, for every fixed
\(\epsilon>0\) at sufficiently small mark slack.
The zero term still has a strict negative relative
margin using \(I\le\mathcal E(CD)^{-\beta/2}\) and
\(R_1R_2\ll T^{1-v/2}\).

## 5. What neither argument pays

At the symmetric limiting top Dirichlet scale
\(R_i,Q_i\asymp T^{7/16}\), the generic unequal-center
box has \(\kappa=1/8\). Without exceptional numerator
or residual-gcd factors, (1) and (4) then recover only
ordinary Cauchy, still \(T^{7/96-o(1)}\) too large in
the limiting worst bin. Equal centers with native
overlaps near \(T^{1/8}\) and residual \(k\) near
\(T^{5/16}\) likewise remain unpaid by (6).

In the unequal case there is a structural reason not to
assume an arbitrary-weight graph expander. Its true reduced
vertices obey \(D a/q-C b/q'=k/(q q')\) modulo one.
For every integer \(j\) a fixed power below \(Q_1Q_2/K\),
the two vertex phases \(e(jD a/q)\), \(e(jC b/q')\)
therefore match up to a power-small error on every edge.
A remaining upper must take account of the genuine
cofactor coefficients on these resonant common-quotient
modes. The recent primary [Kloosterman-fraction
bounds](https://arxiv.org/abs/2611.34917) do not by themselves
supply it: fixing \(C,D\) leaves sequences on sparse multiples
in the lifted denominator ranges, and the frequency
numerator of the completed inverse phase can reach the
square of the full denominator range. The December
[general smooth-energy bound](https://arxiv.org/abs/2612.05935)
has a subpower saving on the cubic stock bound at the
relevant logarithmic smoothness; it does not reach S01.
No outside theorem is used for the new estimates beyond
the elementary analytic tools and genuine stock bounds
explained above.

The [finite replay](../experiments/polylog_friable_unequal_centers.mjs)
checks the reduced numerator ledger, congruence filters,
and exponent comparisons. It is not an asymptotic test.
