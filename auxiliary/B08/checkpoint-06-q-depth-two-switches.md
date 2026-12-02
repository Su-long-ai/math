# B08 checkpoint 06 — q-depth can separate scalar level from both switch-gap depths

**Status: exact finite controls plus a conditional growing construction.** We now have two complementary real-integer examples with the same exact primitive determinant and a common borrow. One has genuine shared-anchor cycles and deep q-adic level, but low switch heights. The other has both switch heights high and both switch-gap pairs q-divisible, but only a matching. The parameterized A08.20 construction gives a linear-size family conditional on primality of \(p_b=3b^2-3b+1\); infinitude of those primes is not claimed.

The new regression is \`q_depth_two_switch_regression.py\`. It uses only the Python standard library.

## 1. Definitions: do not conflate the three depths

For one actual integer record \((X,Y,Z,W)\), let
\[
t=P(X)-P(Y)-P(Z)+P(W),\qquad p\mid t,\qquad q=2.
\]
The two genuine switch channels use the endpoint-gap pairs
\[
G_1=(X-Y,\ Z-W),\qquad
G_2=(X-Z,\ Y-W),
\]
and projective ratios
\[
\alpha=(X-Y)/(Z-W)\pmod p,\qquad
\beta=(X-Z)/(Y-W)\pmod p.
\]
Record separately
\[
d_t=v_2(t),\qquad
d_1=\min(v_2(X-Y),v_2(Z-W)),\qquad
d_2=\min(v_2(X-Z),v_2(Y-W)).
\]
The scalar level can be much deeper than either minimum endpoint-gap depth.

For the A05 primitive determinant, write
\[
s=X+W,\quad r=Y+Z,
\]
\[
a=X^2-XW+W^2+\kappa,\quad
b=Y^2-YZ+Z^2+\kappa
\]
when \(P(U)=U^3+\kappa U\), and put \(g_0=\gcd(s,r)\), \(h_0=\gcd(a,b)\), \(T=t/(g_0h_0)\). The exact borrow is
\[
\eta=\frac{\rho_X+\rho_W-\rho_Y-\rho_Z}{p},
\qquad \rho_U=P(U)\bmod p,\quad 0\le\rho_U<p.
\]
Writing \(K=t/p\), a common \((p,t,T,\eta)\) cell has the same exact lifted shift \((p\eta,K-\eta)\).

## 2. Cycle control: common selectors and deep q-depth, but not high height

Start with B04 checkpoint 05, which gives two exact common-selector cycles for \(P_0(U)=U^3+U\):
\[
p=20231,\quad t_0=2p,\quad T=p,\quad \eta=0.
\]
The cycles are
\[
29\to6\to35\to29,\qquad
29\to41\to48\to29,
\]
with the exact edge tuples and five rainbow labels pinned in
\`research/aux-b04-cycle-monodromy/auxiliary/B04/CHECKPOINT-05-COMMON-EXACT-SELECTORS-COMMUTATOR.md\`
(blob \`ed8c95ee222b554ab6b7574b80b006986b3bc7a5\`).

Scale every root by \(\lambda=24\) and use the fixed cubic
\[
P_\lambda(U)=U^3+\lambda^2U=U^3+576U.
\]
The exact identity \(P_\lambda(\lambda U)=\lambda^3P_0(U)\) gives
\[
t=2p\lambda^3=559346688,\qquad
g_0=24,\quad h_0=1152,\quad T=p=20231.
\]
All six records have the same exact borrow \(\eta=0\), hence the same lifted shift
\[
(p\eta,K-\eta)=(0,2\lambda^3)=(0,27648).
\]

The q-depth audit is:
\[
\boxed{v_2(t)=10,\qquad d_1\ge3,\qquad d_2\ge3.}
\]
Across the six edges, each of \(d_1,d_2\) takes values in \(\{3,4\}\), with minimum exactly 3. Thus both actual switch-gap pairs survive modulo \(2^3\), while the scalar level survives modulo \(2^{10}\).

The two cycles still share graph anchor \(696\). Their full physical-root intersection is
\[
\{144,696,840,984,1056\};
\]
the four non-anchor shared roots are inherited from B04. The five B04 rainbow labels remain rainbow/disjoint across the two cycles under this scaling: native/cross score colours and \(\Omega\) scale by \(\lambda^3\), while their ratios and the local chart are conjugated by the same dilation.

The switch heights do **not** become large under common scaling. The maximum heights in the two channels are 29 and 33, whereas \(\sqrt{20231}/4>35\). The return-map commutator remains nonzero: its quadratic coefficient is conjugated from \(728\) to
\[
728\lambda^{-1}=6774\pmod{20231}.
\]

**Conclusion of this control:** exact \((p,t,T,\eta)\), deep q-depth, both actual switch channels, and a nonzero shared-anchor commutator can coexist on real cycles. This is not a high-height cycle family and is not an A05 even-cycle packing witness.

## 3. High-height control: both q-adic switch channels and a common borrow, but only a matching

Take the B01/A08.20 quadratic packet with \(b=400\), \(p=3b^2-3b+1=478801\):
\[
\begin{aligned}
x(u)&=2u^2+4bu+4u+7b+1,\\
y(u)&=2u^2+4bu+3u+5b,\\
z(u)&=2u^2+4bu+5u+7b+2,\\
w(u)&=2u^2+4bu+4u+5b+2.
\end{aligned}
\]
The unscaled identity is
\[
x(u)^3-y(u)^3-z(u)^3+w(u)^3=p.
\]
Scale the four roots by 2 and keep \(P(U)=U^3\). Every selected packet now has
\[
t=8p=3830408,\qquad g_0=2,\quad h_0=4,\quad T=p.
\]
Its two gap pairs are explicitly
\[
G_1=(2(u+2b+1),\,2(u+2b)),
\]
\[
G_2=(-2(u+1),\,-2(u+2)).
\]
Each pair consists of twice two consecutive integers. Therefore
\[
\boxed{v_2(t)=3,\qquad d_1=d_2=1}
\]
for every packet. Both actual switch channels are present modulo 2, even though the scalar difference is divisible by 8.

Reproduce B01's deterministic minimum-current-degree selection. It retains 392 parameters, with 1,568 globally distinct physical roots. The borrow distribution is
\[
\eta=0:257,\qquad \eta=-1:85,\qquad \eta=1:50.
\]
On the 257-record \(\eta=0\) subfamily, the common lifted shift is exactly \((0,8)\). All checked primitive entries and first-prime local invariants are units; \(T=p\) is exact, not just a congruence.

The two switch projective heights are both at least \(\sqrt p/4\) on 223 of the 392 selected supports. In the common-borrow \(\eta=0\) slice, 136 supports are high in both channels, with
\[
H_p(\alpha)=217\ldots649,\qquad
H_p(\beta)=173\ldots393.
\]
Both switch row colours are separately injective on these 136 supports. Restricting further to \(u\ge200\) leaves 117 such supports, still rainbow in both channels.

The previous B08 checkpoint-05 exhaustive join is preserved by the exact scaling bijection:
\[
(2U)^3=8U^3.
\]
It therefore still has exactly 392 unordered four-root supports and 1,568 sign-role orientations at level \(8p\), with no cross-packet support. Every support is root-disjoint from every other support. Thus the 136 high-high, common-borrow supports form a **matching**, not a cycle-rich graph.

At this scale,
\[
n=1568,\quad M=1910410,\quad p=478801,\quad
M/p=3.99,\quad M/n^2=0.777\ldots.
\]
This is a critical-height finite model, not a superlinear counterexample.

## 4. Conditional parameter family: linear high-high matching at both switches

The preceding packet formulas are available for every \(b\) for which
\[
p_b=3b^2-3b+1
\]
is prime. No proof that this quadratic takes prime values infinitely often is claimed.

For \(u\in[\lceil b/2\rceil,b]\), after the same factor-2 scaling,
\[
\alpha=\frac{u+2b+1}{u+2b},\qquad
\beta=\frac{u+1}{u+2}\pmod {p_b}.
\]
The first ratio has the primitive integer representative \((u+2b,u+2b+1)\). If a primitive \((k,m)\) has height \(H<p_b/(2(u+2b)+1)\), then
\[
p_b\mid k(u+2b+1)-m(u+2b),
\]
whose absolute value is less than \(p_b\). It must be zero, so the primitive pair is \(\pm(u+2b,u+2b+1)\). But \((u+2b+1)(2u+4b+1)>p_b\), so that pair cannot have height below \(p_b/(2(u+2b)+1)\). Hence
\[
H_p(\alpha)\ge\frac{p_b}{2(u+2b)+1}
\ge\frac{p_b}{6b+1}\ge\frac{\sqrt{p_b}}4
\]
for \(b\ge5\).

For the second ratio, if \(H<p_b/(2u+3)\), the same argument forces
\((k,m)=\pm(u+2,u+1)\). For \(b\ge11\),
\[
p_b>(u+2)(2u+3)\quad(1\le u\le b),
\]
so its exact projective height is \(H_p(\beta)=u+2\). Thus \(u\ge b/2\) implies
\[
H_p(\beta)=u+2\ge\frac{\sqrt{p_b}}4.
\]
Both switches are therefore high on the whole upper-half parameter interval.

To make the physical supports disjoint and both row colours injective, join two parameters if any of their four cube-score residues, their first switch row, or their crossed switch row coincide. For fixed \(u\), each root-score collision is a degree-six equation in the other parameter (16 role pairs), and each row collision is degree at most five (two rows). The conflict degree is at most \(16\cdot6+2\cdot5=106\). An independent set in the upper half therefore has \(\gg b\) parameters. The local p-unit exceptions are zeros of a fixed finite list of nonzero bounded-degree polynomials and cost only \(O(1)\) parameters outside their finite exceptional prime set.

For the unscaled \(t=p_b\) records, the primitive determinant identity and the p-unit cleanup force \(g_0=h_0=1\). After scaling by 2, \(g_0=2,h_0=4,T=p_b\). The scaled level is \(t=8p_b\), so \(v_2(t)=3\), and both switch-gap minima are exactly 1. The borrow lies in \(\{-1,0,1\}\); pigeonholing retains \(\gg b\) records with one common exact \(\eta\), hence one common lifted shift \((p_b\eta,8-\eta)\).

This is a **conditional growing linear family** of high-high, two-channel, common-\((p,t,T,\eta)\) matching records. It is not a superlinear family, and it does not prove that the prime sequence \(p_b\) is infinite.

Finite parameter checks from the same deterministic selection:

| \(b\) | \(p_b\) | selected packets | \(\eta=0\) packets | high-high \(\eta=0\) | high-high \(\eta=0,\ u\ge b/2\) |
|---:|---:|---:|---:|---:|---:|
| 50 | 7351 | 43 | 32 | 17 | 14 |
| 120 | 42841 | 114 | 80 | 47 | 40 |
| 400 | 478801 | 392 | 257 | 136 | 117 |

## 5. What this does and does not settle

The two controls separate the requirements cleanly:

- Deep scalar q-depth and a common borrow do not force high switch height.
- High height in both switches, q-divisible endpoint pairs, exact \(T\), and a common borrow do not force physical endpoint overlap.
- The A08.20 conditional family stays linear because its selected four-root packets are disjoint.
- The B04 cycle control has overlap and nonzero commutator, but its two projective heights are below the high-height threshold.

So the next B08 problem is now sharper: find a genuinely nonlinear growing root architecture in which **different high-high supports share actual physical endpoints**, while retaining one exact \((p,t,T,\eta)\) and a common q-depth profile. Do not enlarge the disjoint A08.20 packet sample or count its four orientations as four supports. Use the A05 shared-anchor cycle interface as the cycle target; keep both controls above as mandatory regressions.

No primary A01–A09 owner log, main STATUS, global HANDOFF, or file outside \`auxiliary/B08/\` was changed.
