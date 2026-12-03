# Five-root composite score sparsity does not compress the anchored score-shift menu

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** finite modular/local obstruction.  It shows that the typical composite pair-score energy bound \(D_2(m)\ll n^{2+o(1)}\) in the padded dual-prime inverse cannot by itself imply the five-root score-shift compression required by \`five-root-padded-composite-row-supplier.md\`.

This is not an integer eighth-moment counterexample.  It is an exact
projection-order obstruction to one proposed inference.

## 1. The padded-composite temptation

At a typical composite modulus \(m=pq\), let
\[
 d_C=\#\{(u,v)\in A^2:P(u)+P(v)\equiv C\pmod m\},
 \qquad
 D_2(m)=\sum_C d_C^2.                                      \tag{1}
\]
The padded inverse can preselect labels with
\[
 D_2(m)\ll n^{2+o(1)}
\]
in the fixed/subpower-amplitude regime.

Since \(n^2\) is the diagonal scale for \(n^2\) ordered pairs, this says the
global pair-score rows are nearly as dispersed as possible.  It is tempting
to hope that, after fixing a source score \(C_0\) and one target root \(a\),
the score shift
\[
 \tau(w)=P(a)+P(w)-C_0\pmod m                              \tag{2}
\]
must then lie in a short menu.

The opposite is possible.

## 2. Pure-cubic local model

Take
\[
                       P(X)=X^3
\]
and distinct primes
\[
                       p,q\equiv2\pmod3,
\qquad                 m=pq.
\]
Cubing is a bijection on both \(\mathbf F_p\) and \(\mathbf F_q\), hence by
CRT it is a bijection on \(\mathbf Z/m\mathbf Z\).

Let
\[
                       n\asymp \sqrt m.
\]
There exists a set
\[
                       B\subset\mathbf Z/m\mathbf Z,
\qquad                 |B|=n,
\]
with additive energy
\[
 E_+(B)
   :=\#\{b_1+b_2=b_3+b_4\pmod m:\ b_i\in B\}
   =O(n^2).                                                 \tag{3}
\]

One way to see existence is to choose a random \(n\)-subset.  The diagonal
solutions contribute \(O(n^2)\); a nonforced ordered quadruple satisfies
one additive congruence with probability \(O(1/m)\), so its expected
contribution is \(O(n^4/m)=O(n^2)\).  Hence some choice satisfies (3).

Define
\[
                       A=P^{-1}(B)\subset\mathbf Z/m\mathbf Z.
\]
Choose the standard representatives in \([0,m-1]\).  Then \(|A|=n\), the
physical height is \(M\asymp m\asymp n^2\), and
\[
\begin{aligned}
 D_2(m)
 &=\#\{P(u)+P(v)=P(u')+P(v')\pmod m:\ u,v,u',v'\in A\}\\
 &=E_+(B)
 =O(n^2).                                                   \tag{4}
\end{aligned}
\]
Thus this set has the strongest possible typical pair-score dispersion.

## 3. Every anchored score-shift menu is nevertheless of size \(n\)

Fix any
\[
                       a\in A,\qquad C_0\in\mathbf Z/m\mathbf Z.
\]
For \(w\in A\), the shift (2) is
\[
                       \tau(w)=P(w)+\text{constant}.
\]
Because \(P\) is injective on all residues modulo \(m\), it is injective on
\(A\).  Therefore
\[
       \boxed{\#\{\tau(w):w\in A\}=n.}                      \tag{5}
\]

No averaging over the source score \(C_0\) changes this conclusion.
For every fixed anchor and every fixed source row, all \(n\) possible mates
give different composite score shifts.

Thus the same example simultaneously has

* critical composite modulus \(m\asymp M\);
* globally optimal pair-score energy \(D_2(m)=O(n^2)\); and
* maximally large anchored \(\tau\)-support of size \(n\).

## 4. Consequence for the padded route

The pair-score typicality used in
\`support-padded-all-density-dual-prime-inverse.md\` is extremely useful for
global variance and alias control.  But it cannot be promoted to the
five-root statement
\[
              |\mathcal T(\text{source quartet},a)|=M^{o(1)}
                                                                    \tag{6}
\]
without another arithmetic input.

In fact the directions of the two statements are conceptually opposite:

* small \(D_2(m)\) says different actual pairs prefer **different** score
  rows;
* a five-root score-shift menu asks many possible target mates under one
  anchor to collapse into **few relative rows**.

A globally Sidon-like pair-score map is perfectly compatible with the
largest possible anchored shift menu.

Therefore none of the following is valid:

1. \(D_2(m)\ll n^{2+o(1)}\Rightarrow\) short \(\tau\)-menu;
2. composite single-root score injectivity \(\Rightarrow\) short
   \(\tau\)-menu;
3. the fixed-carry \(\ell^2_{\tau,z}\) upper \(\Rightarrow\) short
   \(\tau\)-support.

The third inference was already excluded analytically by the code-support
warning in the fixed-carry theorem; the present model shows the same
phenomenon at the elementary pair-score level.

## 5. What additional input would suffice

The padded-composite route now needs a genuine **source-target correlation**,
not more row dispersion.  Useful possibilities include:

* an exact/polynomial relation predicting \(\tau\) from the source quartet
  and target anchor;
* a positive same-row reservoir forcing \(\tau=0\) on a power-dense part;
* a bounded-menu relative score forecast;
* a weighted anchored-\(\tau\) operator whose total positive mass can be
  bounded at fifth scale without converting it to a pointwise menu.

Global \(D_2\)-typicality may be used inside such an argument, but cannot be
the forecasting mechanism itself.
