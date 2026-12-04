# High-center aggregation compresses to a large two-lambda synchronized strip

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** deterministic aggregation reduction.  After the target-resultant, split-component and boundary-cancellation theorems, a polynomial high-center branch either lies in a globally fifth-scale exceptional corpus or yields a \(K^{1-o(1)}\)-sized subset of the synchronized base book on which the two ordered crossed-chord invariants
\[
\Lambda(R)=\bigl(\lambda_q(d_R),\lambda_q(d_{R+d_*})\bigr)
\]
are constant.  Thus auxiliary-center reuse can be eliminated from the description of the residual.  The remaining two-lambda strip carrier is not yet proved small.

## 1. Dense exceptional base-pair graph

Use the high-center setup with one synchronized root-private book
\[
\mathcal B,\qquad |\mathcal B|=K,
\]
and one fixed nonzero canonical direction
\[
d_*.
\]

The center/base incidence theorem
\`five-root-dense-target-resultant-graph.md\`
produces, on every genuinely polynomial center-load branch, a set
\[
E_{\rm exc}\subset\mathcal B\times\mathcal B
\]
of nonresonant ordered base pairs with
\[
\boxed{
|E_{\rm exc}|=K^{2-o(1)}.
}
\tag{1}
\]

For every \((R,T)\in E_{\rm exc}\), the two physical horizontal target edges
are
\[
E_R=(d_R,d_{R+d_*}),
\qquad
E_T=(d_T,d_{T+d_*}),
\]
where each \(d_*\)-translate is a genuine record of the same synchronized
strip.

## 2. All local nongeneric charts are already paid

The subsequent supplier theorems prove:

1. vertical source components give a q-gap five-root terminal;
2. nonvertical source components, split or nonsplit, give ordered q-lambda
   matching on the simple boundary;
3. internal lambda collisions are themselves q-lambda five-root terminals;
4. self-high-order, cross-denominator and tangent boundary cancellations
   have absolute global cost \(M^{o(1)}n^5\);
5. repeated roots, zero gaps and signed-score aliases are absent from the
   bank-first globally root/score-injective source.

Therefore, after removing one globally fifth-scale corpus, every remaining
edge of \(E_{\rm exc}\) obeys
\[
\boxed{
\lambda_q(d_R)=\lambda_q(d_T),
\qquad
\lambda_q(d_{R+d_*})=\lambda_q(d_{T+d_*}).
}
\tag{2}
\]

No center variable remains in (2).

## 3. Define the two-lambda colour of one base record

For every base record for which both horizontal positions are live, put
\[
\boxed{
\Lambda(R)
=
\left(
\lambda_q(d_R),
\lambda_q(d_{R+d_*})
\right)
\in\mathbf F_q^2.
}
\tag{3}
\]

Then every generic exceptional edge is simply an equality edge:
\[
(R,T)\in E_{\rm gen}
\Longrightarrow
\Lambda(R)=\Lambda(T).
\tag{4}
\]

Let the fibres be
\[
\mathcal B_\omega
=
\{R\in\mathcal B:\Lambda(R)=\omega\}.
\]
The total number of ordered equality edges is
\[
\sum_\omega |\mathcal B_\omega|^2.
\tag{5}
\]

If the removed globally fifth-scale target corpus consumes the entire
high-center positive mass, the supplier branch is already paid.  Otherwise
the surviving generic graph still has
\[
|E_{\rm gen}|=K^{2-o(1)}
\tag{6}
\]
at the exponent level, and hence
\[
\sum_\omega|\mathcal B_\omega|^2
\ge K^{2-o(1)}.
\tag{7}
\]

## 4. One fibre has near-full book size

Since
\[
\sum_\omega|\mathcal B_\omega|\le K,
\]
we have
\[
\sum_\omega|\mathcal B_\omega|^2
\le
\left(\max_\omega|\mathcal B_\omega|\right)K.
\]

Combine with (7):
\[
\boxed{
\max_\omega|\mathcal B_\omega|
\ge
K^{1-o(1)}.
}
\tag{8}
\]

Thus there is one pair
\[
(\lambda_0,\lambda_1)\in\mathbf F_q^2
\]
and a synchronized physical subbook
\[
\boxed{
\mathcal B_{\lambda_0,\lambda_1}
\subset\mathcal B,
\qquad
|\mathcal B_{\lambda_0,\lambda_1}|
=
K^{1-o(1)},
}
\tag{9}
\]
such that for every \(R\) in the subbook
\[
\boxed{
\lambda_q(d_R)=\lambda_0,
\qquad
\lambda_q(d_{R+d_*})=\lambda_1.
}
\tag{10}
\]

The exact level \(h\), native \((p,q)\), fixed p-rows, canonical lift
direction \(d_*\), root privacy, exact score injectivity and low-doubling
lift structure are inherited.

## 5. Why this is the correct aggregation output

The original high-center issue was that one paid base pair could have many
auxiliary center witnesses.

Equation (9) removes that variable entirely.

The residual is now described only by the original synchronized base
records and two literal one-chord modular invariants.  All center
multiplicities have already served their purpose: they forced the dense
target-resultant graph whose equality structure produced (9).

Therefore:
\[
\boxed{
\text{polynomial high-center reuse}
\Longrightarrow
\text{paid}
\quad\text{or}\quad
\text{large two-lambda synchronized strip}.
}
\tag{11}
\]

No factor counting the number of center witnesses is required on the
right-hand branch.

## 6. The two-lambda carrier is not automatically subpower

One must not claim more than (9).

For one crossed chord
\[
d=(a,v)
\]
and one fixed
\[
\lambda=\lambda_q(d),
\]
the target mate satisfies
\[
v^2+(a+\lambda)v+(a^2+\kappa-\lambda a)\equiv0\pmod q.
\]
Given \(a\), this has at most two q-residue roots, and global q-root
injectivity gives \(O(1)\) physical mates.

But \(a\) itself can range through the root set.  Thus a fixed lambda chord
fibre can have size \(O(n)\), and the synchronized book is only known to
have
\[
K\ge n^{\delta-o(1)}.
\]

Moreover the fixed p-rows of the CRT matrix are **pair-score rows**, not
fixed root residues.  They may not be used to delete the free endpoint
choice.

So (9) is a structural carrier, not a contradiction.

## 7. Exact residual to attack

A record \(R\) in (9) has:

- exact nonzero level \(h\);
- fixed p-score rows and one varying q-score column;
- one exact upper pair score \(S_R\), injective over the book;
- a fixed canonical translation
  \[
  S_{R+d_*}=S_R+U;
  \]
- one crossed chord of \(R\) on the conic
  \[
  Q_\kappa(a,v)=\lambda_0(a-v)\pmod q;
  \]
- the corresponding crossed chord of \(R+d_*\) on
  \[
  Q_\kappa(a',v')=\lambda_1(a'-v')\pmod q.
  \]

The remaining supplier P0 is therefore:

> bound or classify a root-private low-doubling exact-score strip carrying
> a fixed pair of crossed-chord lambda values on one nonzero exact
> translation.

Possible legal exits are:

1. prove the two-lambda fibre is \(K^{1-\eta}\) on the actual low-doubling
   carrier;
2. derive a prefix-visible exact/raw selector and return to the five-root
   terminal;
3. show a power-rich two-lambda fibre lies on a bounded-degree
   characteristic-zero carrier already paid by the main ledger;
4. produce a genuine finite-field countermodel showing that the low-doubling
   / exact-lift information is still insufficient, thereby redirecting the
   supplier route to the full-correspondence spectral branch.

The disproved single-native-prime raw-menu inference is not used.
