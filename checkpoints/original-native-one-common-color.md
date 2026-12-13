# One common score translation in all four actual chords

**Proved native-prime supply at any winning real displacement.**
No isolation, high-amplitude regime, low doubling, incoming row
model or extra prime is assumed. In a single residue-injective
subalphabet, choose **one** nonzero colour \(s\bmod p\). All
four targets are then determined from the four positive sources:
translate two of their scores by \(s\) and the other two by
\(-s\), and use the unique occupied lifts. A whole family of
colours is forced. The cost for one colour is \(p^3\), not
\(p\); no bound for their remaining integer energy is claimed.

## 1. Precise statement

Use the monotone polynomial-height shell with a fixed integral
cubic, \(n=|A|\), \(z_x=f(x)\), \(F_A(t)=\sum_A e(t z_x)\).
Put
\[
 T=\int |F_A|^8\ge n^{5+\delta},\qquad
 H_A(d)=\int |F_A(t)|^4|F_A(t+d)|^4\,dt\ge T/L_0
\]
for fixed \(\delta>0,\ L_0=n^{o(1)}\); \(d=0\) is allowed.
Use \(L=n^{o(1)}\) for changing losses, uniform for these \(d\).
On almost every prime \(p\asymp n\) we can fix a single
\(B=B_p\subset A\), **before \(d\) or a colour test**, with
no two occupied scores equal modulo \(p\).

For \(s\ne0\bmod p\) form the actual ordered chords
\[
 D_s=\{(x,y)\in B^2:z_x-z_y\equiv s\pmod p\},\qquad
                           g(x,y)=z_x-z_y.
\]
For four ordered chords \(e_i=(x_i,y_i)\in D_s\), put
\(v=g(e_1)-g(e_2)=g(e_3)-g(e_4)\) with this equality over
the **integers**. Define
\[
 S_s(d)=\operatorname{Re}
      \sum_{\substack{e_1,e_2,e_3,e_4\in D_s,\ v\text{ as above}\\
                      v\ne0,\ \text{eight distinct roots}}}
                 e(-dv).
\]
Thus \(p\mid v\) is the original phase mark. The positive roots
in the original equation are \(x_1,y_2,y_3,x_4\); their partners
have scores shifted by \(-s,+s,+s,-s\), respectively. These are
true raw-root targets in \(B\), not necessarily raw shifts by \(s\).

For every \(w:\mathbb F_p\to[0,\infty)\) with \(w(0)=1\),
nonnegative Fourier transform and \(W=\sum_s w(s)\),
\[
 \boxed{\displaystyle
 \sum_{s\ne0} w(s) S_s(d)
   \ \ge\ \frac{W H_A(d)}{L p^3}
              -\frac{L n^4}{p}-L W n^2 .}                       \tag{1}
\]
In particular for \(W\ge L' n^4p^2/T\) with a sufficiently
large subpower \(L'\), a positive lower \(WT/(L p^3)\) holds.

* With \(w=1\), the same colour across all four chords retains
  signed stock \(T/(L p^2)\), and one colour alone retains
  \(T/(L p^3)\).
* Call a colour good if \(S_s(d)\ge T/(L_1p^3)\) for a
  sufficiently large fixed subpower \(L_1\). For **every**
  \(E\subset\mathbb F_p\) of size at least \(L'n^4p^2/T\),
  good colours occur among \(E-E\): use
  \(w(s)=r_{E-E}(s)/|E|\). In fact the sum over all ordered
  unequal pairs in \(E\) is at least \(|E|^2T/(Lp^3)\).
  In the graph joining residues whose difference is good, the
  independence number is \(O(L'n^4p^2/T)\). Symmetry follows by
  reversing all four chords. Thus there are at least
  \(T/(L n^5)\) good colours by the greedy independent-set bound.
* Taking any dilated interval for \(E\), this supplies one
  common nonzero translation of the form \(s=k u\bmod p\)
  for **any** \(u\ne0\), with \(0<|k|\le L'n^4p^2/T+1\)
  after enlarging the loss if necessary. For an excess
  \(n^{5+\delta}\) this list has size at most
  \(n^{1-\delta+o(1)}\); for \(T=n^{6-o(1)}\) it is
  subpower. Neither an arbitrary translate of the interval
  nor an arbitrary specified singleton is asserted.

## 2. A fixed genuinely injective alphabet

We spell out an issue with applying injectivity to a *signed*
sum. By the cubic divisor bound binary nonzero differences have
multiplicity \(L\), and \(\int|F_A|^4\le Ln^2\).
For each fixed \(x\) the average over primes \(p\asymp n\)
of its score class size is \(n^{o(1)}\): all other differences
are nonzero of polynomial height. Trim classes of size greater
than a large subpower \(J\). For the discarded set \(D\),
\(\mathbb E_p T_8(D)\le T\max_x\Pr_p(x\in D)\) by counting
positive octets and looking at one fixed slot. Take \(J\)
large enough so that outside an exceptional \(o(1)\) fraction
\(T_8(D)=o(T/L_0^8)\). A telescoping difference with Hölder
on the eight factors gives
\(H_{A\setminus D}(d)=H_A(d)+o(T/L_0)\), uniformly in \(d\).

Independently in every remaining residue select at most one
actual root, each root with probability \(1/J\), leaving the
cell empty with the remaining probability. For the selected
set \(B\), the error \(F_B-F_{A\setminus D}/J\) at any \(t\)
is a sum of \(O(n)\) independent centered complex variables
of absolute value at most two. In its eighth absolute moment
every singleton index vanishes, giving expected integral
\(O(n^4)\). Fix one choice with this bound. Its error in
\(L^8\) is \(O(n^{1/2})\), power-smaller than
\(T^{1/8}/(J L_0)\). The same telescoping argument now gives
\[
              H_B(d)=J^{-8}(H_A(d)+o(T/L_0)) .                   \tag{2}
\]
This choice is independent of the shift and all future masks.
We do not assume monotonicity under arbitrary pruning.

## 3. Pair the two real angles before squaring

Use \(F=F_B\) and, including the zero colour for this calculation,
\[
 b_s(t)=\sum_{e\in D_s}e(tg(e))
   =p^{-1}\sum_{j\bmod p}|F(t+j/p)|^2e_p(-js).
\]
Write \(F_j=F(t+j/p)\), \(F'_j=F(t+d+j/p)\), and
\[
               J_d(t)=p^{-1}\sum_j |F_j|^2|F'_j|^2 .
\]
The nonnegative spectrum of \(w\) gives the **pointwise**
real inequality
\[
 \sum_s w(s)b_s(t)\overline{b_s(t+d)}
   =p^{-2}\sum_{j,k}|F_j|^2|F'_k|^2
                  \sum_s w(s)e_p((k-j)s)
   \ge (W/p)J_d(t).                                               \tag{3}
\]
Only equal indices \(j=k\) were used for the lower bound. This
is not a claim that shifted correlations away from the centre
are small. By injectivity \(b_0=|B|\le n\). Removing it and
using weighted Cauchy at the two angles gives
\[
 \sum_{s\ne0}w(s)|b_s(t)|^2|b_s(t+d)|^2
   \ge W^{-1}\big((W/p)J_d(t)-n^2\big)_+^2
   \ge (W/p^2)J_d(t)^2-(2n^2/p)J_d(t).
\]
Here \(\int J_d\le Ln^2\) by Cauchy, while
\(\int J_d^2\ge H_B(d)/p\) by retaining the diagonal in the
nonnegative square. Integrate and use (2). For each colour,
orthogonality of actual integer lags gives precisely the full
four-chord signed count before properness deletions.

## 4. Uniformly remove degeneracies

Every \(D_s\), \(s\ne0\), has size at most \(n\), with each
root incident to at most one outgoing and one incoming chord.
Each integer score gap occurs at most \(L\) times. At a fixed
lag the number of ordered chord pairs is therefore \(\le Ln\);
those pairs involving a given root number at most \(4L\).
The zero lag contributes at most \(Ln^2\) octets. Within one
book only \(O(n)\) pairs share a root, costing \(Ln^2\) with
their partners. To remove a cross-book shared root, pick the
first pair in at most \(n^2\) ways and allow a fixed one of
its four roots to recur in the second pair at the same lag,
costing \(O(L)\) choices. Thus all absolute losses together
are \(\le Ln^2\) **per colour**. This proves (1).

## 5. The same good colour survives every further cheap partition

Fix a good \(s\). Partition \(D_s\) in each of the two books
separately, into \(K_1,K_2\) classes with no regularity
requirement. In each book keep only two chords in the same
class for that book. In addition prescribe any positive integer
\(\ell\) and require \(\ell\mid v\). If
\[
                 K_1K_2\ell\le n^{\delta-\epsilon}
\]
for a fixed \(\epsilon>0\), the proper signed sum is still at
least \(T/(L p^3 K_1K_2\ell)\). The quantifiers here allow the
partitions to be chosen **after** the good colour.

Indeed with \(b_{s,C}\) the sum in a class, the nonnegative
wave \(V_i=\sum_C |b_{s,C}|^2\) dominates \(|b_s|^2/K_i\)
by Cauchy. To impose the extra mark integrate
\(V_1(t)V_2(t+d+j/\ell)\) and average over \(j\bmod\ell\).
Every term is nonnegative, so the \(j=0\) lower bound divided
by \(\ell\) remains. For that lower bound the full unpartitioned
integral differs from \(S_s(d)\) by at most \(Ln^2\). All
properness deletions in the new count are also at most
\(Ln^2\), within the fixed power margin. This does not assert
positivity for arbitrary preassigned octet weights.

For example, a partition by both ordered raw endpoint residues
modulo \(r\) uses \(K_i\le r^2\), forcing both horizontal
chords in each book to be raw \(r\)-multiples at cost \(r^4\)
for the two books together. The vertical score displacement is
still the same \(s\) in both books. Other applications can
partition by ordinary length bins or by extra arithmetic labels.

## 6. A simultaneous common raw direction

One can add a raw modulus \(r\) and ask that all four raw
differences \(x_i-y_i\) equal the same \(h\bmod r\).
For example let \(w\equiv1\) on scores and allow every common
\(h\). The signed proper lower then is
\[
           \frac{H_A(d)}{Lp^2r^3}
                    -\frac{Ln^4}{pr}-Lpn^2.                       \tag{4}
\]
It is useful for \(r^3\le n^{\delta-\epsilon}\). In a different
test one can insist on **\(h=0\)**, i.e. four genuine raw
multiples of \(r\), with lower
\[
           \frac{H_A(d)}{Lp^2r^4}
                    -\frac{Ln^4}{pr}-Lpn^2.                       \tag{5}
\]
These require no randomness in \(r\). The simultaneous
common-direction version does not guarantee \(h\ne0\).

Indeed repeat §3 on the product group, twisting the root sum
by \(e(jx/r)\) as well as the score by \(e(kz_x/p)\).
In the first test the positive definite weight on the group
is 1 (mass \(pr\)), in the second it is the indicator of the
subgroup \(h=0\) (mass \(p\)). No other score-zero entry
survives except \((0,0)\). Now \(J_d\) averages the two
squared absolute values over both twists with normalization
\(1/(pr)\). Its integral is still at most \(Ln^2\) by the
fourth-moment majorant for each twist. Its squared integral
\(\int J_d(t)^2\,dt\) is at least \(H_B(d)/(pr^2)\) by
keeping the \(p\) diagonal products with both raw frequencies
zero. The leading coefficient in the Cauchy lower is the
weight mass divided by \((pr)^2\). Finally, summing the
degeneracies over \(h\) at one fixed \(s\) costs no more
than in §4, since their underlying octets are disjoint.
This proves (4)–(5). For (5) the sufficient range is
\(r^4\le n^{\delta-\epsilon}\); alternatively the case
\(d=0\) also follows directly by Cauchy on the raw classes.

## Remaining test

For one colour let
\[
              u(e)=(g(e)-\tilde s)/p\in\mathbb Z.
\]
At \(d=0\) this asks for a large additive energy of the true
integer \(u(e)\), not merely the field curve
\(f(x)-f(y)=s\bmod p\). A power-uniform \(n^{2+o(1)}\)
bound for all colours in one sufficient menu, or a matching
weighted average on such a menu at one typical prime, would
rule out a fixed excess. No such upper is proved here.
A falsifiable intermediate test is whether large translated
energy can persist simultaneously on a substantial family of
dilations of the short menu while passing the arbitrary
partitions in §5. Large modulus-side anticoncentration on its
own is not a proof of integer energy cancellation.
