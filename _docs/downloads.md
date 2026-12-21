---
title: Downloads
permalink: /lisem/downloads/
---

#### LISEM software

The LISEM software (including the LISEM Hazard model) is a separate geo-spatial modelling tool developed by B. van den Bout.
See the [github page](https://github.com/bastianvandenbout/LISEM) and the [LISEM docs](/lisem/) for more details.

Version 0.2.3

| [Windows-64x Portable zipped executable](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Portable/lisem_0.2.3.zip/download) | ![LISEM](/assets/img/LISEM.png) |
| [Windows-64x installer](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Installer/LISEM-0.2.3-win64.exe/download) | ![LISEM](/assets/img/LISEM.png) |
| [Windows-64x Python Wheel](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Python%20Wheel/lisem-0.2.3-py3-none-any.whl/download) | ![LISEM](/assets/img/LISEM.png) |

Version 0.2.2

| [Windows-64x Portable zipped executable](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Portable/lisem_0.2.2.zip/download) | ![LISEM](/assets/img/LISEM.png) |
| [Windows-64x installer](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Installer/LISEM-0.2.2-win64.exe/download) | ![LISEM](/assets/img/LISEM.png) |
| [Windows-64x Python Wheel](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Python%20Wheel/lisem-0.2.2-py3-none-any.whl/download) | ![LISEM](/assets/img/LISEM.png) |

Version 0.2.1

| [Windows-64x Portable zipped executable](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Portable/lisem_0.2.1.zip/download) | ![LISEM](/assets/img/LISEM.png) |
| [Windows-64x installer](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Installer/LISEM-0.2.1-win64.exe/download) | ![LISEM](/assets/img/LISEM.png) |
| [Windows-64x Python Wheel](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Python%20Wheel/lisem-0.2.1-py3-none-any.whl/download) | ![LISEM](/assets/img/LISEM.png) |

Version 0.1.1

| [Windows-64x Portable zipped executable](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Portable/lisem_0.1.1.zip/download) | ![LISEM](/assets/img/LISEM.png) |
| [Windows-64x installer](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Installer/LISEM-0.1.1-win64.exe/download) | ![LISEM](/assets/img/LISEM.png) |
| [Windows-64x Python Wheel](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Python%20Wheel/lisem-0.1.1-py3-none-any.whl/download) | ![LISEM](/assets/img/LISEM.png) |

#### LISEM Hazard (legacy)

The LISEM Hazard model does not receive active support. It has become pretty stable, and is available here:

[Windows-64x Portable executable](https://sourceforge.net/projects/lisem/files/OpenLISEM%20Hazard%20%28public%20beta%29/)

<details>
<summary>Additional files (machine learning models, example datasets)</summary>

#### Machine learning models
The following machine learning models have been made for the purpose of creating high-resolution elevation data from low-resolution source data.
Use the following code to apply the model to an elevation file:
```
hr.tif = ApplyMLModel({lr.tif},"model.onnx",32,32,{0,3,1,2});
```
Where "model.onnx" should be replaced with the model that you want to use.

[Dahal-EBRN-Austria](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Neural%20Networks/ebrn_at_dahal_model.onnx/download)

[Dahal-EBRN-Dominica (Best option)](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Neural%20Networks/ebrn_dm_dahal_model.onnx/download)

The following models are currently not yet working within LISEM, but could be used with the ONNX or Tensorflow API.
[Dahal-ESRGAN-Austria](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Neural%20Networks/esrgan_at_dahal_model.onnx/download)

[Dahal-ESRGAN-Dominica](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/Neural%20Networks/esrgan_dm_dahal_model.onnx/download)

#### Example datasets

Below are the example datasets for the LISEM tutorials on the youtube channel:

[LISEM model landslide simulation for Acheron](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/ExampleGeoData/acheron.zip/download)
[Dominica Grande-Bay data](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/ExampleGeoData/dominica.zip/download)
[Test Lake](https://sourceforge.net/projects/lisem/files/LISEM%20%28beta%20release%20new%20software%29/ExampleGeoData/lake.zip/download)

The following links provide some more example datasets, featuring terrain elevation, geophysical parameters, land cover, soil types and precipitation data.
These can be used to test the physically-based model.

[Example datasets](https://sourceforge.net/projects/lisem/files/Example%20Datasets/)

#### Old manual

[Old OpenLISEM Hazard manual](https://sourceforge.net/projects/lisem/files/Documentation%20and%20Manual/documentation15.pdf/download)

</details>
