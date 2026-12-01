# A08 checkpoint: A02's n^-1 three-code energy is a subfield-sharp obstruction

**Status: PROVED abstract extremizer; prime-field route isolated.**

Let
[
K=mathbf F_{q^2},qquad H=mathbf F_q,qquad n=q.
]
Partition (H=Usqcup V) roughly in half and take the (q^2=n^2) distinct
three-code points
[
(C(a),a,b),qquad a,bin H,
]
with (C=0) on (U) and (C=1) on (V).  Give every point weight
(q^{-2}=n^{-2}).

For (	au=1) and every (cin H^	imes),
[
N_{m raw}(1,c)=q|U||V|.
]
Hence
[
oxed{
sum_{c
e0}|mathcal N_{1,c}|^2
=
rac{1+o(1)}{16n}.
}
]

So the (n^{-1}) positive three-code incidence scale from A02 is genuinely
sharp over a field with a square-root subfield.

Moreover (K^	imes/H^	imes) has nontrivial characters.  Any such
multiplicative character is trivial on every (cin H^	imes), so the
extremizer exhibits **complete Mellin phase alignment** as well.

The actual first-prime field is (mathbf F_p) with (p) prime and has no
such subfield.  Thus the strongest replacement is now precise:

> attack near-saturation via prime-field no-subfield / sum-product
> expansion, preferably retaining the physical root provenance.

Proof:
[notes/a08-subfield-three-code-extremizer.md](../notes/a08-subfield-three-code-extremizer.md)

Regression:
[experiments/a08_subfield_three_code_extremizer.py](../experiments/a08_subfield_three_code_extremizer.py)

**NEXT:** formulate an inverse statement for near-(n^{-1}) three-code
energy in (mathbf F_p): high energy should force approximate simultaneous
additive/multiplicative closure, which a prime-field sum-product theorem can
exclude or power-save.
