# General private necklaces: adjacent ordinary-defect support products are target-paid below the Lai--Wu threshold

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** PROVED two-turn refinement of the rooted-book \(L^8\) ledger. The unrestricted code budget remains OPEN.

The preceding rooted-book Lai--Wu theorem bounded the sector in which every
used rooted book had a small ordinary-defect support.  That hypothesis can be
weakened substantially.

For a rooted pair \(e=(a',a)\), write
\[
c_e(J)=\#\{d\in\mathcal B(e):J_e(d)=J\},
\qquad
s_e=|\{J:c_e(J)>0\}|,
\]
and
\[
E_e=\sum_Jc_e(J)^2.
\]

Then
\[
B_e^2\le s_eE_e.
\]
The global Lai--Wu theorem gives
\[
\sum_eE_e\ll n^{5-\sigma+o(1)},
\qquad
\sigma=\frac1{23750},
\]
at the historical critical height.

The new observation is that the **adjacent** startup sum can be paid whenever
the product \(s_es_f\) of the two ordinary-defect supports is small, even if
one of the two books is individually very broad.

## 1. Adjacent rooted-book startup sum

On the extracted almost-regular long carrier, the two-mark/local-label
propagation theorem reduces the startup contribution to
\[
\sum_{a_0,a_1,a_2}
B_{a_1,a_0}B_{a_2,a_1}
\tag{1}
\]
times the later physical degree factor \(d^{2\ell-5}\), where \(d=U/n\).

Fix a threshold \(S_2\ge1\) and retain only adjacent rooted-pair triples
satisfying
\[
s_{a_1,a_0}s_{a_2,a_1}\le S_2.
\tag{2}
\]

For one such pair,
\[
B_{a_1,a_0}B_{a_2,a_1}
\le
\sqrt{
s_{a_1,a_0}s_{a_2,a_1}
E_{a_1,a_0}E_{a_2,a_1}}
\le
\sqrt{S_2}\,
\sqrt{E_{a_1,a_0}E_{a_2,a_1}}.
\tag{3}
\]

## 2. Sum over the shared physical center

For a fixed middle root \(x=a_1\), put
\[
T_x=\sum_{a\in A}\sqrt{E_{x,a}}.
\]
Then the sum of the right side of (3) over all \(a_0,a_2\) is at most
\[
\sqrt{S_2}\,T_x^2.
\]

By Cauchy,
\[
T_x^2
\le
n\sum_aE_{x,a}.
\tag{4}
\]

Summing the shared center and using the global Lai--Wu ledger,
\[
\boxed{
\sum_{\substack{a_0,a_1,a_2\\
s_{a_1,a_0}s_{a_2,a_1}\le S_2}}
B_{a_1,a_0}B_{a_2,a_1}
\ll
\sqrt{S_2}\,n^{6-\sigma+o(1)}.
}
\tag{5}
\]

No pointwise cap on a rooted book is used.

## 3. Insert the later physical-label propagation

After the startup, every remaining local-label menu on the almost-regular
carrier has size at most \(M^{o(1)}d\).  Therefore (5) gives
\[
\boxed{
\mathcal I_{\ell,\mathrm{adj\text{-}ord}\le S_2}^{\rm priv}(U)
\ll
\sqrt{S_2}\,
n^{6-\sigma+o(1)}
d^{2\ell-5}.
}
\tag{6}
\]

The target is
\[
n^3d^{2\ell-2}.
\]
Hence the whole adjacent-support-product sector is paid whenever
\[
\sqrt{S_2}
\le
\frac{d^3}{n^{3-\sigma-o(1)}},
\]
or equivalently
\[
\boxed{
S_2
\le
\frac{d^6}{n^{6-2\sigma-o(1)}}.
}
\tag{7}
\]

## 4. Top-dyad consequence

At
\[
d\asymp n,
\]
equation (7) becomes
\[
\boxed{
S_2\le n^{2\sigma-o(1)}.
}
\tag{8}
\]

Thus, after paying this sector and cyclically re-rooting the necklace, every
surviving top-dyad code may be required to satisfy on both true translated
rosters
\[
\boxed{
s_i s_{i+1}>n^{2\sigma-o(1)}
\quad\text{for every adjacent pair of turns.}
}
\tag{9}
\]

Multiplying (9) around one \(\ell\)-cycle gives
\[
\left(\prod_{i=0}^{\ell-1}s_i\right)^2
>
n^{2\sigma\ell-o(1)},
\]
hence
\[
\boxed{
\left(\prod_{i=0}^{\ell-1}s_i\right)^{1/\ell}
>
n^{\sigma-o(1)}.
}
\tag{10}
\]

So the surviving top branch has **geometric-mean polynomial breadth** in the
true ordinary horizontal defect on each shore, even if the breadth alternates
between neighboring turns.

## 5. Relation to the adjacent high-book condition

Independently, the two-mark propagation pruning already forces
\[
B_iB_{i+1}>d^3M^{-o(1)}
\tag{11}
\]
for every adjacent pair on an unclosed almost-regular carrier.

The current residual therefore satisfies simultaneously
\[
\boxed{
B_iB_{i+1}>d^3M^{-o(1)}
}
\]
and
\[
\boxed{
s_i s_{i+1}>
\frac{d^6}{n^{6-2\sigma+o(1)}}
}
\tag{12}
\]
on both physical rosters.

This is a genuinely two-turn condition.  A successor may now use the
jointly broad horizontal defects before any one-center Cauchy step.

## 6. Scope

The estimate is critical-height as stated because it imports the explicit
Lai--Wu exponent in the form
\[
\sum_eE_e\ll n^{5-\sigma+o(1)}.
\]
Away from \(M=n^{2+o(1)}\), retain the more general factor
\(M^{1/2-1/47500+\varepsilon}n^4\).

The theorem does not close a family in which all adjacent defect-support
products exceed (7).  That remaining family is exactly the variable-horizontal
multi-turn sector to which a Lai--Wu expansion/inverse theorem should be
applied.
